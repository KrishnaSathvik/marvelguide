"use client";

import { useState } from "react";
import { NEWS, type NewsTag } from "@/content";
import { useSearchReveal } from "@/lib/search-events";
import { Card } from "./Card";

const FILTERS: { label: string; tags: NewsTag[] | null }[] = [
  { label: "All", tags: null },
  { label: "Confirmed", tags: ["Confirmed"] },
  { label: "Reports and rumors", tags: ["Report", "Rumor", "Fan theory"] },
  { label: "Not true", tags: ["Not true"] },
];

/** Every story, newest first, with a filter for how sure it is. */
export function NewsList() {
  const [at, setAt] = useState(0);
  useSearchReveal("news-", () => setAt(0));
  const tags = FILTERS[at].tags;
  const items = tags ? NEWS.filter((n) => tags.includes(n.tag)) : NEWS;
  return (
    <>
      <div className="fbar" role="group" aria-label="Filter the news">
        {FILTERS.map((f, i) => (
          <button key={f.label} type="button" className={i === at ? "fchip on" : "fchip"} aria-pressed={i === at} onClick={() => setAt(i)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="newslist">
        {items.map((n) => (
          <Card key={n.id} n={n} />
        ))}
      </div>
    </>
  );
}
