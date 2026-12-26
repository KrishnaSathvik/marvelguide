import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Art } from "@/components/Art";
import { Lead, Row, SectionHead, Tag } from "@/components/ui";
import {
  C,
  EARTHS,
  ENC,
  ORDERS,
  slug,
  TEAMS_E,
  TIERS,
  VILLAINS,
  VROWS,
  type EncRow,
} from "@/content";
import { ConnectionMap, SacredTimeline } from "./Diagrams";
import { Directory } from "./Directory";
import { FilmsGrid } from "./FilmsGrid";
import { SeriesGrid } from "./SeriesGrid";

/** Encyclopedia rows (legacy `rowsH` / `erow`). */
function EncRows({ rows }: { rows: EncRow[] }) {
  return (
    <div className="chaps">
      {rows.map((r, i) => (
        <Row
          key={r.id}
          id={r.id}
          index={i}
          className="erow"
          media={
            <>
              <Art fit={WHOLE.test(r.id) ? "contain" : "cover"} artKey={`enc-${r.id}`} alt={r.sub ? `${r.title}: ${r.sub}` : r.title} label={r.title} icon="film" color={C.red} />
              {r.swatch && <span className="swatch" style={{ background: r.swatch }} />}
              <span className="cyr">{r.badge}</span>
            </>
          }
        >
          <div className="etop">
            <h2>{r.title}</h2>
            <Tag t={r.tag} />
          </div>
          {r.sub && (
            <span className="w">{r.sub}</span>
          )}
          {r.blocks.map(([h, p]) => (
            <Fragment key={h}>
              <h3 className="mini">{h}</h3>
              <p>{p}</p>
            </Fragment>
          ))}
          {r.lead && <Lead title={r.lead[0]}>{r.lead[1]}</Lead>}
        </Row>
      ))}
    </div>
  );
}

/** Logos and collages lose their point when cropped, so they are shown whole. Film stills fill the frame. */
const WHOLE = /^(mcu-|phase-|tva-variants|time-rules|inf-heist|tva-anchor)/;

function Why({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="why">
      <b>{label}</b>
      {children}
    </div>
  );
}

const SCALE = { universal: C.red, cosmic: C.purple, global: C.orange, street: C.blue };

function Villains() {
  return (
    <>
      <EncRows rows={VROWS} />
      <h2 className="h3">
        The most dangerous, ranked
      </h2>
      <div className="legend">
        <span>
          <i style={{ background: C.red }} />
          Threatens everything
        </span>
        <span>
          <i style={{ background: C.purple }} />
          Threatens planets
        </span>
        <span>
          <i style={{ background: C.orange }} />
          Threatens the world
        </span>
        <span>
          <i style={{ background: C.blue }} />
          Personal
        </span>
      </div>
      <div className="vlist">
        {VILLAINS.map((v, i) => (
          <div key={v.id} className="vrow" id={v.id}>
            <span className="rk">{i + 1}</span>
            <div>
              <b>{v.n}</b>
              <small>{v.p}</small>
            </div>
            <div className="vbar">
              <i style={{ "--w": `${v.w}%`, background: SCALE[v.sc] } as CSSProperties} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Teams() {
  return (
    <>
      <div className="grid g3">
        {TEAMS_E.map((t) => (
          <div key={t.id} className="box rv team-card team2" id={t.id} style={{ borderTop: `10px solid ${t.c}` }}>
            <Art artKey={`teamimg-${slug(t.n)}`} alt={t.n} label="Team" icon="users" color={t.c} sizes="(max-width: 640px) 100vw, 33vw" />
            <div className="top">
              <h4>{t.n}</h4>
              <span className="est" style={{ background: t.c }}>
                {t.e}
              </span>
            </div>
            <p>{t.p}</p>
            <div className="mem">{t.m}</div>
            <div style={{ marginTop: 12 }}>
              <Tag t={t.tg} />
            </div>
          </div>
        ))}
      </div>
      <Why label="Also">The Defenders (Daredevil, Jessica Jones, Luke Cage, Iron Fist) operate at street level.</Why>
    </>
  );
}

function Power() {
  return (
    <>
      <div className="tiers">
        {TIERS.map(([name, sub, col, who], i) => (
          <div
            key={name}
            className="tier"
            id={`tier-${6 - i}`}
            style={{ "--tc": col, transitionDelay: `${i * 0.06}s` } as CSSProperties}
          >
            <div className="tl">
              <b>{name}</b>
              <small>{sub}</small>
            </div>
            <div className="who">
              {who.map((n) => (
                <span key={n} className="pill">
                  {n}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Multiverse() {
  return (
    <>
      <div className="grid g3">
        {EARTHS.map((e) => {
          const name = /^\d/.test(e.n) ? "Earth-" + e.n : e.n;
          return (
            <div key={e.id} className="box rv earth earth2" id={e.id} style={{ "--ec": e.c } as CSSProperties}>
              <Art artKey={`earthimg-${slug(e.n)}`} alt={`${name}: ${e.t}`} label="Universe" icon="globe" color={e.c} sizes="(max-width: 640px) 100vw, 33vw" />
              <div className="top">
                <span className="num">{name}</span>
                <Tag t={e.tg} />
              </div>
              <h4 style={{ marginTop: 8 }}>{e.t}</h4>
              <p>{e.p}</p>
            </div>
          );
        })}
      </div>
      <EncRows rows={ENC["e-multiverse-rows"]} />
    </>
  );
}

function Orders() {
  return (
    <>
      <div className="grid g3">
        {ORDERS.map((o) => (
          <div key={o.id} className="box" id={o.id} style={{ borderTop: `10px solid ${o.c}` }}>
            <div className="top">
              <h4>{o.n}</h4>
              <span className="sub">{o.s}</span>
            </div>
            <p>{o.p}</p>
          </div>
        ))}
      </div>
      <Why label="Only have a weekend?">
        <Link href="/guide/watch" style={{ color: "var(--yellow)" }}>
          Watch these six
        </Link>
        .
      </Why>
    </>
  );
}

/** Page heading and intro. `seo` is the search title when the heading alone is too short. */
export const CHAPTER_META: Record<string, { title: string; seo: string; lede: string }> = {
  "e-mcu": {
    title: "What is the MCU?",
    seo: "What Is the MCU? Marvel's Movie Universe Explained",
    lede: "The Marvel Cinematic Universe is one long story told across Marvel Studios' movies and shows. Here is how it works.",
  },
  "e-phases": {
    title: "Phases and sagas",
    seo: "MCU Phases in Order: All 6 Phases Explained",
    lede: "Marvel groups its movies into six phases. Phases 1 to 3 are the Infinity Saga. Phases 4 to 6 are the Multiverse Saga, which ends with Secret Wars.",
  },
  "e-films": {
    title: "Every MCU film",
    seo: "All MCU Movies in Order of Release",
    lede: "All 40 movies in the order they came out. Filter by saga or phase.",
  },
  "e-series": {
    title: "Every Disney+ series",
    seo: "All Marvel Disney+ Series in Order",
    lede: "The shows have been part of the story since 2021. Animated ones, like What If…?, take place in other universes.",
  },
  "e-stones": {
    title: "The Infinity Stones",
    seo: "The 6 Infinity Stones Explained",
    lede: "What each of the six stones does, where it shows up, and where it ends up.",
  },
  "e-infinity": {
    title: "Thanos and the Snap",
    seo: "Thanos, the Snap and the Blip Explained",
    lede: "How Thanos wiped out half of all life, the five years after, and how the Avengers brought everyone back.",
  },
  "e-heroes": {
    title: "All characters",
    seo: "MCU Characters List: 77 Heroes and Who Plays Them",
    lede: "77 heroes and allies from three universes. Pick a team, or search by name or actor.",
  },
  "e-villains": {
    title: "The villains",
    seo: "MCU Villains Ranked and Explained",
    lede: "Who they were, what they wanted, and how it ended. Our ranking of the most dangerous is at the bottom.",
  },
  "e-teams": {
    title: "The teams",
    seo: "Every MCU Team: Avengers, X-Men, Fantastic Four and More",
    lede: "Who fights with whom, from the Avengers to the X-Men.",
  },
  "e-power": {
    title: "Who's strongest?",
    seo: "Strongest MCU Characters, Ranked",
    lede: "Our own ranking, based on what each character has done on screen. Feel free to disagree.",
  },
  "e-tva": {
    title: "The TVA and timelines",
    seo: "The TVA and the Sacred Timeline Explained",
    lede: "Who guards time, what a variant is, and what Loki changed.",
  },
  "e-multiverse": {
    title: "The multiverse",
    seo: "The MCU Multiverse Explained: Every Known Earth",
    lede: "Every universe we've seen so far, and how people cross between them.",
  },
  "e-time": {
    title: "Time travel",
    seo: "How Time Travel Works in the MCU",
    lede: "The rules from Endgame, made simple. You can't change your own past.",
  },
  "e-tech": {
    title: "Gear and magic objects",
    seo: "MCU Tech and Magic Objects Explained",
    lede: "The things the story keeps coming back to: Iron Man's suits, vibranium, Cap's shield, Thor's hammer and more.",
  },
  "e-map": {
    title: "How it all connects",
    seo: "How the MCU Movies Connect: One Simple Map",
    lede: "One map of the big events, from Iron Man to Doomsday. Follow the numbers.",
  },
  "e-orders": {
    title: "Watch orders",
    seo: "Best Order to Watch the MCU",
    lede: "There is no wrong order. Pick the one that fits the time you have.",
  },
};

/** Chapter bodies by legacy chapter id. */
export const CHAPTER_BODY: Record<string, () => ReactNode> = {
  "e-mcu": () => <EncRows rows={ENC["e-mcu"]} />,
  "e-phases": () => (
    <>
      <div className="sagas">
        <div>
          <b>The Infinity Saga</b>
          <span>Phases 1 to 3, from 2008 to 2019. Thanos and the Infinity Stones.</span>
        </div>
        <div>
          <b>The Multiverse Saga</b>
          <span>Phases 4 to 6, from 2021 to 2027. Many universes, then Doomsday and Secret Wars.</span>
        </div>
      </div>
      <EncRows rows={ENC["e-phases"]} />
    </>
  ),
  "e-films": () => <FilmsGrid />,
  "e-series": () => <SeriesGrid />,
  "e-stones": () => (
    <>
      <EncRows rows={ENC["e-stones"]} />
      <Why label="Where are the Stones now?">
        Thanos destroyed the six Stones in the main timeline. The Avengers later borrowed earlier versions during the
        Time Heist, and Steve returned those borrowed Stones to their original points in history.
      </Why>
    </>
  ),
  "e-infinity": () => <EncRows rows={ENC["e-infinity"]} />,
  "e-heroes": () => <Directory />,
  "e-villains": () => <Villains />,
  "e-teams": () => <Teams />,
  "e-power": () => <Power />,
  "e-tva": () => (
    <>
      <SacredTimeline />
      <EncRows rows={ENC["e-tva"]} />
    </>
  ),
  "e-multiverse": () => <Multiverse />,
  "e-time": () => <EncRows rows={ENC["e-time"]} />,
  "e-tech": () => <EncRows rows={ENC["e-tech"]} />,
  "e-map": () => (
    <>
      <ConnectionMap />
      <p className="note">Each event sets up the next one. The Time Heist cracks time open, and that opens the door to the multiverse.</p>
    </>
  ),
  "e-orders": () => <Orders />,
};

/** One chapter: the heading, then the body. */
export function Chapter({ id }: { id: string }) {
  const meta = CHAPTER_META[id];
  const Body = CHAPTER_BODY[id];
  return (
    <div className="echap" id={id}>
      <SectionHead title={meta.title} lede={meta.lede} />
      <Body />
    </div>
  );
}
