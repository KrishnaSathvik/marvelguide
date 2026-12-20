"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Art } from "@/components/Art";
import { ENCORE_POSTER, PosterFrame } from "@/components/EncorePosters";
import { Icon } from "@/components/Icon";
import { C, CAST, LANE, OFFICIAL, TRACKS, WATCH, type TrackKey } from "@/content";
import { useSearchReveal } from "@/lib/search-events";

/* Same storage keys as the legacy site. */
const KEY = "rtd-v3";
const TRACK_KEY = KEY + "-t";

/* Tiny localStorage-backed store so React reads it without hydration mismatches. */
const listeners = new Set<() => void>();
const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* private mode etc. */
  }
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  addEventListener("storage", l);
  return () => {
    listeners.delete(l);
    removeEventListener("storage", l);
  };
};
const useStored = (k: string) => useSyncExternalStore(subscribe, () => read(k), () => null);

const TABS: { k: TrackKey; b: string; s: string }[] = [
  { k: "weekend", b: "Weekend sprint", s: "6 titles · includes Doomsday" },
  { k: "official", b: "Official Disney+ 15", s: "14 films + Loki · ~41 hrs" },
  { k: "deep", b: "Deep cuts", s: "7 extras, including Encore" },
];

const byId = Object.fromEntries(WATCH.map((x) => [x.id, x]));
const fmt = (m: number) => {
  const h = Math.floor(m / 60),
    mm = m % 60;
  return h ? `${h}h ${String(mm).padStart(2, "0")}m` : `${mm}m`;
};

function isTrack(value: string | undefined): value is TrackKey {
  return value === "weekend" || value === "official" || value === "deep";
}

function artKey(id: string) {
  if (id === "doom") return "film-avengers-doomsday";
  return `poster-${id}`;
}

export function WatchList({ list }: { list?: string }) {
  const requested = isTrack(list) ? list : null;
  const rawDone = useStored(KEY);
  const rawTrack = useStored(TRACK_KEY);
  const done = useMemo<Record<string, 1>>(() => {
    try {
      return JSON.parse(rawDone || "{}") || {};
    } catch {
      return {};
    }
  }, [rawDone]);
  const stored: TrackKey = rawTrack && rawTrack in TRACKS ? (rawTrack as TrackKey) : "weekend";
  const [chosen, setChosen] = useState<TrackKey | null>(requested);
  const track: TrackKey = chosen ?? stored;
  const ids = TRACKS[track].ids;
  // Search result in another list: switch to the first list that contains it.
  useSearchReveal("watch-", (target) => {
    const id = target.slice("watch-".length);
    const tr = (Object.keys(TRACKS) as TrackKey[]).find((k) => TRACKS[k].ids.includes(id));
    if (tr && tr !== track) {
      setChosen(tr);
      write(TRACK_KEY, tr);
    }
  });

  // Staggered card entrance, re-run when the track changes (legacy: 70ms per card).
  const [shown, setShown] = useState<{ track: TrackKey; n: number }>({ track, n: 0 });
  useEffect(() => {
    if (!requested) return;
    setChosen(requested);
    write(TRACK_KEY, requested);
  }, [requested]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = ids.map((_, i) => setTimeout(() => setShown({ track, n: i + 1 }), reduce ? 0 : 70 * i));
    return () => timers.forEach(clearTimeout);
  }, [track, ids]);
  const visible = shown.track === track ? shown.n : 0;

  const setDone = (next: Record<string, 1>) => write(KEY, JSON.stringify(next));
  const toggle = (id: string) => {
    const next = { ...done };
    if (next[id]) delete next[id];
    else next[id] = 1;
    setDone(next);
  };
  const reset = () => {
    const next = { ...done };
    ids.forEach((i) => delete next[i]);
    setDone(next);
  };

  const n = ids.filter((i) => done[i]).length;
  const total = ids.reduce((a, i) => a + (byId[i].m || 0), 0);
  const left = ids.filter((i) => !done[i]).reduce((a, i) => a + (byId[i].m || 0), 0);

  return (
    <>
      <div className="tabs" id="tabs" role="tablist" aria-label="Watch lists">
        {TABS.map((t) => (
          <button
            key={t.k}
            type="button"
            role="tab"
            aria-selected={track === t.k}
            className={track === t.k ? "tab on" : "tab"}
            onClick={() => {
              setChosen(t.k);
              write(TRACK_KEY, t.k);
            }}
          >
            <b>{t.b}</b>
            <small>{t.s}</small>
          </button>
        ))}
      </div>
      <p className="trackdesc">{TRACKS[track].d}</p>
      <div className="legend">
        {(Object.keys(LANE) as (keyof typeof LANE)[]).map((k) => (
          <span key={k}>
            <i style={{ background: `var(--${k})` }} />
            {LANE[k]}
          </span>
        ))}
      </div>
      <div className="meter">
        <div className="mbar">
          <i style={{ width: `${(n / ids.length) * 100}%` }} />
        </div>
        <div className="mstat" aria-live="polite">
          {n === ids.length ? (
            <>
              <b>All {ids.length} done!</b>{" "}
              You&apos;re ready for Secret Wars.
            </>
          ) : (
            <>
              <b>
                {n}/{ids.length}
              </b>{" "}
              watched
              {total > 0 && (
                <>
                  {" "}
                  · <b>{fmt(left)}</b> to go of ~{fmt(total)}
                </>
              )}
            </>
          )}
        </div>
        <button type="button" className="linkbtn" onClick={reset}>
          Reset
        </button>
      </div>
      <div className="wgrid" data-n={ids.length}>
        {ids.map((id, i) => {
          const x = byId[id];
          const c = C[x.lane];
          const off = OFFICIAL.includes(id);
          const series = x.t.startsWith("Series");
          const cast = CAST["poster-" + id] ?? CAST[artKey(id)];
          const external = !!x.link?.startsWith("http");
          return (
            <article
              key={id}
              id={`watch-${id}`}
              className={["wc", done[id] ? "done" : "", i < visible ? "show" : ""].filter(Boolean).join(" ")}
            >
              <div className="pw">
                {id === "encore" ? (
                  <PosterFrame src={ENCORE_POSTER} alt="Avengers: Endgame: Encore poster" />
                ) : (
                  <Art artKey={artKey(id)} alt={`${x.n} poster`} label="Poster" icon="film" color={c} sizes="(max-width: 640px) 100vw, 25vw" />
                )}
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                {off && track !== "official" && (
                  <span className="off">
                    <Icon name="star" /> Official list
                  </span>
                )}
                <span className="lane" style={{ background: c }}>
                  {LANE[x.lane]}
                </span>
                <div className="stamp">
                  <span>WATCHED</span>
                </div>
              </div>
              <div className="body">
                <h3>{x.n}</h3>
                <div className="meta">
                  <span>
                    <Icon name="calendar" />
                    {x.y}
                  </span>
                  <span>
                    <Icon name={series ? "tv" : "film"} />
                    {x.t}
                  </span>
                  <span>
                    <Icon name="clock" />
                    {x.when
                      ? x.when
                      : x.m
                        ? (series ? "~" : "") + fmt(x.m)
                        : x.link?.includes("disneyplus.com")
                          ? "Disney+"
                          : "Theatrical"}
                  </span>
                </div>
                {cast && (
                  <div className="stars">
                    <Icon name="users" />
                    <span>Starring {cast.join(", ")}</span>
                  </div>
                )}
                <p>{x.why}</p>
                <div className="pills">
                  {x.ch.map((k) => (
                    <span key={k} className="pill">
                      {k}
                    </span>
                  ))}
                </div>
                <div className="acts">
                  <button
                    type="button"
                    className={done[id] ? "wbtn on" : "wbtn"}
                    aria-pressed={!!done[id]}
                    onClick={() => toggle(id)}
                  >
                    <Icon name="check" />
                    {done[id] ? "Watched" : "Mark watched"}
                  </button>
                  {x.link && (
                    <a
                      className={x.link.includes("disneyplus.com") ? "wbtn dplus" : "wbtn"}
                      href={x.link}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <Icon name={x.link.includes("fandango.com") ? "ticket" : x.link.startsWith("/") ? "crown" : "play"} />
                      {x.lt}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
