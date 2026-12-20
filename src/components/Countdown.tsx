"use client";

import { useEffect, useState } from "react";

type Parts = { d: string; h: string; m: string; s: string } | "now" | null;

const DOOMSDAY = new Date("2026-12-18T00:00:00");

function parts(target: Date): Parts {
  const ms = target.getTime() - Date.now();
  if (ms <= 0) return "now";
  const s = Math.floor(ms / 1000);
  const pad = (v: number) => String(v).padStart(2, "0");
  return { d: String(Math.floor(s / 86400)), h: pad(Math.floor((s % 86400) / 3600)), m: pad(Math.floor((s % 3600) / 60)), s: pad(s % 60) };
}

/**
 * Days, hours, minutes, seconds until `target`. Renders "--" on the server, then ticks.
 * Doomsday's US opening is the default so older call sites stay put.
 */
export function Countdown({
  target = DOOMSDAY,
  doneValue = "NOW",
  doneLabel = "In theaters",
  ariaLabel = "Time until Avengers: Doomsday opens in the US",
}: {
  target?: Date;
  doneValue?: string;
  doneLabel?: string;
  ariaLabel?: string;
}) {
  const [p, setP] = useState<Parts>(null);
  const at = target.getTime();
  useEffect(() => {
    const tick = () => setP(parts(new Date(at)));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [at]);

  if (p === "now") {
    return (
      <div className="count">
        <div className="cbox">
          <b>{doneValue}</b>
          <span>{doneLabel}</span>
        </div>
      </div>
    );
  }
  const cells: [keyof Exclude<Parts, "now" | null>, string][] = [
    ["d", "Days"],
    ["h", "Hours"],
    ["m", "Mins"],
    ["s", "Secs"],
  ];
  return (
    <div className="count" role="timer" aria-label={ariaLabel}>
      {cells.map(([k, label]) => {
        const v = p ? p[k] : "--";
        return (
          <div key={k} className="cbox">
            <b key={v} className={p ? "flip" : undefined}>
              {v}
            </b>
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}
