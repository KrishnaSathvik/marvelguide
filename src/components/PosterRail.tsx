"use client";

import { useEffect, useRef, useState } from "react";
import { Art } from "./Art";
import { Icon } from "./Icon";
import { useArt } from "./ArtProvider";

export type PosterShot = { key: string; alt: string; cap: string };

/** Poster row. Tap one to open the full picture, then step through the set. */
export function PosterRail({ posters }: { posters: readonly PosterShot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: -1 | 1) => {
    setOpen((i) => (i === null ? i : (i + dir + posters.length) % posters.length));
  };

  const shot = open === null ? null : posters[open];

  return (
    <>
      <p className="poster-note">Tap one to open it full size.</p>
      <div className="poster-rail">
        {posters.map((p, i) => (
          <button key={p.key} type="button" className="poster-open" onClick={() => setOpen(i)}>
            <Art artKey={p.key} alt="" label={p.cap} sizes="180px" />
            <span>{p.cap}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="poster-lightbox"
        aria-label={shot ? shot.alt : "Poster"}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          else if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shot && open !== null && (
          <div className="poster-stage">
            <div className="poster-bar">
              <span>
                {open + 1} / {posters.length}
              </span>
              <button type="button" className="poster-x" onClick={() => setOpen(null)} aria-label="Close">
                <Icon name="x" />
              </button>
            </div>
            <div
              className="poster-frame"
              onPointerDown={(e) => {
                startX.current = e.clientX;
              }}
              onPointerUp={(e) => {
                const dx = e.clientX - startX.current;
                if (dx > 48) step(-1);
                else if (dx < -48) step(1);
              }}
            >
              <FullPoster key={shot.key} artKey={shot.key} alt={shot.alt} />
            </div>
            <div className="poster-bar">
              <button type="button" className="poster-step" onClick={() => step(-1)} aria-label="Previous poster">
                <Icon name="arrow-right" />
              </button>
              <b>{shot.cap}</b>
              <button type="button" className="poster-step" onClick={() => step(1)} aria-label="Next poster">
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function FullPoster({ artKey, alt }: { artKey: string; alt: string }) {
  const art = useArt(artKey);
  if (!art) return <p>{alt}</p>;
  // The stored file, not a resized copy. 768×1024 is the whole poster.
  return <img src={art.src} alt={alt} width={768} height={1024} />;
}
