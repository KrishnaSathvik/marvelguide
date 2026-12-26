"use client";

import { useRouter } from "next/navigation";
import { startTransition, useOptimistic } from "react";
import { posterPageHref } from "@/lib/poster-pages";

/** The list on top of the posters. The pick lives in the address, so Back, reload and a shared link all keep it. */
export function PosterPicker({ movies, movie }: { movies: readonly { slug: string; title: string }[]; movie?: string }) {
  const router = useRouter();
  const [picked, setPicked] = useOptimistic(movie ?? "");
  return (
    <label className="poster-pick">
      <span>Choose a movie</span>
      <select
        value={picked}
        onChange={(e) => {
          const next = e.target.value;
          startTransition(() => {
            setPicked(next);
            router.push(posterPageHref(1, next || undefined), { scroll: false });
          });
        }}
      >
        <option value="">All movies</option>
        {movies.map((m) => (
          <option key={m.slug} value={m.slug}>
            {m.title}
          </option>
        ))}
      </select>
    </label>
  );
}
