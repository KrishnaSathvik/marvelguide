"use client";

import { useState } from "react";
import { CERTAINTY_LABEL, FATES, FATE_LABEL, type FateStatus } from "@/content/release";

const ORDER: FateStatus[] = [
  "survived",
  "deceased",
  "presumed-deceased",
  "captured",
  "altered-memories",
  "variant",
  "unknown",
];

export function FateBoard() {
  const [status, setStatus] = useState<FateStatus | "all">("all");
  const rows = status === "all" ? FATES : FATES.filter((f) => f.status === status);
  return (
    <>
      <div className="fbar" role="group" aria-label="Filter the list">
        <button type="button" className={status === "all" ? "fchip on" : "fchip"} aria-pressed={status === "all"} onClick={() => setStatus("all")}>
          All ({FATES.length})
        </button>
        {ORDER.map((key) => {
          const n = FATES.filter((f) => f.status === key).length;
          if (!n) return null;
          return (
            <button key={key} type="button" className={status === key ? "fchip on" : "fchip"} aria-pressed={status === key} onClick={() => setStatus(key)}>
              {FATE_LABEL[key]} ({n})
            </button>
          );
        })}
      </div>
      <div className="grid g2">
          {rows.map((f) => (
            <article key={f.id} id={`fate-${f.id}`} className="box fate">
              <div className="top">
                <h3>{f.name}</h3>
                <span className="tag canon">{FATE_LABEL[f.status]}</span>
              </div>
              <p className="src">
                {f.where} · {CERTAINTY_LABEL[f.certainty]}
              </p>
              <p>{f.summary}</p>
              <p className="src">
                {f.sequel === "named-on-screen" ? "The movie says he comes back in Secret Wars." : "Not confirmed for Secret Wars."}
              </p>
            </article>
          ))}
      </div>
    </>
  );
}
