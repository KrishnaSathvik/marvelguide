"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

const ID = "Wb8Tq_HD4E8";

/** Marvel Entertainment's final trailer. The iframe loads on click, so the page doesn't pull YouTube in until then. */
export function Trailer() {
  const [on, setOn] = useState(false);
  return (
    <div className="trailer-frame">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0`}
          title="Avengers: Doomsday final trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)}>
          {/* YouTube's poster. hqdefault is the size that always exists; maxres upgrades it when the file is there. */}
          <img
            src={`https://i.ytimg.com/vi/${ID}/maxresdefault.jpg`}
            alt=""
            onError={(e) => {
              e.currentTarget.src = `https://i.ytimg.com/vi/${ID}/hqdefault.jpg`;
            }}
          />
          <span className="hit">
            <b>
              <Icon name="play" />
              <span className="sr-only">Play the final trailer</span>
            </b>
          </span>
        </button>
      )}
    </div>
  );
}
