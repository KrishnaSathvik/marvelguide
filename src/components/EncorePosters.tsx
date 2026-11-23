import Image from "next/image";

/** Owner-supplied Endgame: Encore one-sheets. Served from /public, not the art table. */
export const ENCORE_POSTER = "/encore/endgame-encore.jpg";
export const ENCORE_INFINITY = "/encore/endgame-encore-infinity-vision.jpg";
export const ENCORE_STILL = "/encore/steve-peggy.webp";
export const WANDA_STILL = "/encore/wanda.webp";

export const ENCORE_POSTERS = [
  { src: ENCORE_POSTER, alt: "Avengers: Endgame: Encore poster", cap: "Encore" },
  {
    src: ENCORE_INFINITY,
    alt: "Avengers: Endgame: Encore Infinity Vision poster",
    cap: "Infinity Vision · September 25",
  },
] as const;

/** Poster frame matching the site's ink border. Parent CSS sets the aspect ratio. */
export function PosterFrame({ src, alt, fit = "cover" }: { src: string; alt: string; fit?: "cover" | "contain" }) {
  return (
    <div className={fit === "contain" ? "art has contain" : "art has"}>
      {fit === "contain" && <Image src={src} alt="" aria-hidden fill sizes="(max-width: 860px) 100vw, 50vw" className="bd" />}
      <Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
    </div>
  );
}

export function EncorePosterPair() {
  return (
    <div className="encore-posters rv">
      {ENCORE_POSTERS.map((p) => (
        <figure key={p.src}>
          <PosterFrame src={p.src} alt={p.alt} />
          <figcaption>{p.cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}
