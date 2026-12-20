"use client";

import { useState, type CSSProperties } from "react";
import { Art } from "@/components/Art";
import { Icon } from "@/components/Icon";
import { CH, DPLUS, TEAMS } from "@/content";
import { useSearchReveal } from "@/lib/search-events";

/** Disney+ title pages and the Marvel brand page both read "Stream on Disney+". */
const isDisneyPlus = (url: string) => url === DPLUS || url.startsWith("https://www.disneyplus.com/");

const tc = Object.fromEntries(TEAMS.map((t) => [t.k, t]));
/* Confirmed first, then set up on screen, rumored last. */
const CARDS = [...CH.filter((h) => !h.rm && !h.tz), ...CH.filter((h) => h.tz), ...CH.filter((h) => h.rm)];
const CHIPS = [
  { k: "all", n: `All (${CH.length})`, c: "#111" },
  ...TEAMS,
  ...(CH.some((h) => h.rm) ? [{ k: "rm", n: "Rumored", c: "#888" }] : []),
];

export function Roster() {
  const [k, setK] = useState("all");
  useSearchReveal("char-", () => setK("all"));
  return (
    <>
      <div className="fbar" role="group" aria-label="Filter characters">
        {CHIPS.map((t) => (
          <button
            key={t.k}
            type="button"
            className={k === t.k ? "fchip on" : "fchip"}
            aria-pressed={k === t.k}
            onClick={() => setK(t.k)}
          >
            <i style={{ background: t.c }} />
            {t.n}
          </button>
        ))}
      </div>
      <div className="rgrid">
        {CARDS.map((h) => {
          const t = tc[h.tm];
          const hidden = k === "rm" ? !h.rm : k !== "all" && h.tm !== k;
          return (
            <article
              key={h.id}
              id={`char-${h.id}`}
              className="tc rv"
              data-hide={hidden ? "" : undefined}
              style={{ "--tc": t.c } as CSSProperties}
            >
              <div className="team">
                <span>{t.n}</span>
                <Icon name="shield" />
              </div>
              <Art artKey={`char-${h.id}`} alt={h.n} label="Character art" icon="users" color={t.c} sizes="(max-width: 640px) 50vw, 20vw" />
              <div className="tx">
                {h.rm ? (
                  <span className="rmtag">Rumored</span>
                ) : h.tz ? (
                  <span className="rmtag tz">Canon setup</span>
                ) : h.inf ? (
                  <span className="rmtag tz">In the film</span>
                ) : null}
                <b className="nm">{h.n}</b>
                <div className="ac">
                  {h.a}
                  {h.s ? " · " + h.s : ""}
                </div>
                <div className="mt">
                  Meet them in: <em>{h.meet}</em>
                </div>
                <a className="lk" href={h.l} target="_blank" rel="noopener noreferrer">
                  <Icon name="external-link" />
                  {h.lp ? "Official profile" : isDisneyPlus(h.l) ? "Stream on Disney+" : "Official film page"}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
