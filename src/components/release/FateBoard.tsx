"use client";

import { useState } from "react";
import { Art } from "@/components/Art";
import { FATES, FATE_LABEL, fateArt, type FateStatus } from "@/content/release";
import { useSearchReveal } from "@/lib/search-events";

/** Filter order, and the badge colour for each. No status shares a colour with another. */
const ORDER: [FateStatus, string][] = [
  ["survived", "alive"],
  ["deceased", "died"],
  ["presumed-deceased", "probably-dead"],
  ["captured", "taken"],
  ["altered-memories", "new-memories"],
  ["variant", "another-version"],
  ["unknown", "unknown"],
];
const COLOR = Object.fromEntries(ORDER) as Record<FateStatus, string>;

export function FateBoard() {
  const [status, setStatus] = useState<FateStatus | "all">("all");
  useSearchReveal("fate-", () => setStatus("all"));
  const rows = status === "all" ? FATES : FATES.filter((f) => f.status === status);
  const chip = (key: FateStatus | "all", label: string, n: number) => (
    <button
      key={key}
      type="button"
      className={status === key ? "fchip on" : "fchip"}
      aria-pressed={status === key}
      onClick={() => setStatus(key)}
    >
      {label} <small>{n}</small>
    </button>
  );
  return (
    <>
      <div className="fbar" role="group" aria-label="Filter the list">
        {chip("all", "Everyone", FATES.length)}
        {ORDER.map(([key]) => chip(key, FATE_LABEL[key], FATES.filter((f) => f.status === key).length))}
      </div>
      <div className="fates">
        {rows.map((f) => (
          <article key={f.id} id={`fate-${f.id}`} className="fate" data-status={COLOR[f.status]}>
            <Art artKey={fateArt(f)} alt={f.name} label={f.name} icon="users" sizes="(max-width: 700px) 50vw, 290px" />
            <div className="tx">
              <span className={`st ${COLOR[f.status]}`}>{FATE_LABEL[f.status]}</span>
              <h2>{f.name}</h2>
              <p>{f.summary}</p>
              {f.crossedOff && <p className="crossed">Crossed off Doom&apos;s Christmas list</p>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
