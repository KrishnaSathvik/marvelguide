"use client";

import { useState, type CSSProperties } from "react";
import { Art } from "@/components/Art";
import { CH, DPLUS, TEAMS } from "@/content";
import { useSearchReveal } from "@/lib/search-events";

/** Disney+ title pages and the Marvel brand page both read "Watch on Disney+". */
const isDisneyPlus = (url: string) => url === DPLUS || url.startsWith("https://www.disneyplus.com/");

const tc = Object.fromEntries(TEAMS.map((t) => [t.k, t]));
/** `inf` marks a surprise appearance. Those stay on the Who's left page, so this page is safe before the movie. */
const CARDS = CH.filter((h) => !h.inf);
const CHIPS = [{ k: "all", n: "Everyone", c: "#111" }, ...TEAMS];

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
          const hidden = k !== "all" && h.tm !== k;
          return (
            <article
              key={h.id}
              id={`char-${h.id}`}
              className="tc"
              data-hide={hidden ? "" : undefined}
              style={{ "--tc": t.c } as CSSProperties}
            >
              <div className="team">
                <span>{t.n}</span>
              </div>
              <Art artKey={`char-${h.id}`} alt={h.n} label={h.n} icon="users" color={t.c} sizes="(max-width: 640px) 50vw, 20vw" />
              <div className="tx">
                <h2 className="nm">{h.n}</h2>
                <div className="ac">
                  {h.a}
                  {h.s ? " · " + h.s : ""}
                </div>
                <div className="mt">
                  First, watch: <em>{h.meet}</em>
                </div>
                <a className="lk" href={h.l} target="_blank" rel="noopener noreferrer">
                  {h.lp ? "On Marvel.com" : isDisneyPlus(h.l) ? "Watch on Disney+" : "On Marvel.com"}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
