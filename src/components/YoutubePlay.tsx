"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

/** Largest first. A missing size is a 404, or a 120px placeholder that still "loads". */
const POSTERS = ["maxresdefault", "sddefault", "hqdefault", "0"] as const;

/** These uploads have no large poster. YouTube answers with a 120px placeholder instead. */
const POSTER_START: Record<string, number> = {
  mx3uWcjGR2o: 1,
  "AXQ7o-GztBk": 1,
  M7jRi2hrOdE: 1,
  "uo-aZ7tSj5o": 2,
  AZHqHjLRjfI: 2,
};

function posterSrc(id: string, step: number) {
  return `https://i.ytimg.com/vi/${id}/${POSTERS[step]}.jpg`;
}

/** Loads the player on click, same as the Doomsday trailer. */
export function YoutubePlay({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(POSTER_START[id] ?? 0);
  const next = () => setStep((n) => Math.min(n + 1, POSTERS.length - 1));
  return (
    <div className="trailer-frame">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play ${title}`}>
          <img
            src={posterSrc(id, step)}
            alt=""
            loading="lazy"
            onError={next}
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth < 200) next();
            }}
          />
          <span className="hit">
            <b>
              <Icon name="play" />
              <span className="sr-only">Play</span>
            </b>
          </span>
        </button>
      )}
    </div>
  );
}
