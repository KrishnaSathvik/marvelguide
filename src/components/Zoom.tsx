"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { NewsImage } from "@/content";

/** A row of pictures. Press one to see it full size, then step through the rest. */
export function Drawings({ images, credit }: { images: NewsImage[]; credit: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const many = images.length > 1;
  const step = (dir: 1 | -1) => setOpen((n) => (n === null ? n : (n + dir + images.length) % images.length));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const shot = open === null ? null : images[open];
  return (
    <>
      <div className="drawings">
        {images.map((img, i) => (
          <button key={img.src} type="button" onClick={() => setOpen(i)} aria-label={`Open full size: ${img.alt}`}>
            <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 900px) 50vw, 290px" />
          </button>
        ))}
      </div>
      <p className="credit">{credit}</p>
      <dialog
        ref={dialog}
        className="zoom"
        aria-label={shot?.alt ?? "Picture"}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shot && open !== null && (
          <div className="in">
            <div>
              <span>
                {open + 1} of {images.length}
              </span>
              <button type="button" onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
            <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="100vw" />
            <div>
              <button type="button" onClick={() => step(-1)} disabled={!many}>
                Back
              </button>
              <button type="button" onClick={() => step(1)} disabled={!many}>
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
