import Image from "next/image";
import Link from "next/link";
import { Spoiler } from "@/components/Spoiler";
import { Drawings } from "@/components/Zoom";
import { newsDate, type NewsItem } from "@/content";

function Sources({ links }: { links: NewsItem["links"] }) {
  if (!links.length) return null;
  return (
    <div className="src">
      {links.map((l) =>
        l.url.startsWith("/") ? (
          <Link key={l.url} href={l.url}>
            {l.name}
          </Link>
        ) : (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
            {l.name}
          </a>
        ),
      )}
    </div>
  );
}

export function Card({ n }: { n: NewsItem }) {
  return (
    <article className={n.big ? "nc big" : "nc"} id={n.id}>
      {n.images && (
        <div className="pics">
          <Drawings images={n.images} credit="Drawings posted by Robert Downey Jr. on Instagram, December 25, 2026." />
        </div>
      )}
      {n.pic && (
        <div className="pic">
          <Image src={n.pic.src} alt={n.pic.alt} width={1200} height={675} sizes="(max-width: 759px) 100vw, (max-width: 1079px) 50vw, 390px" />
        </div>
      )}
      <Body n={n} />
    </article>
  );
}

function Body({ n }: { n: NewsItem }) {
  return (
    <div className="body">
      <div className="top">
        <time dateTime={n.date}>{newsDate(n)}</time>
      </div>
      <h2>{n.title}</h2>
      {n.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {n.spoiler && (
        <Spoiler>
          {n.spoiler.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {n.spoilerImages && (
            <div className="ig-grid">
              {n.spoilerImages.map((img) => (
                <figure key={img.src}>
                  <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 700px) 45vw, 200px" />
                </figure>
              ))}
            </div>
          )}
        </Spoiler>
      )}
      <Sources links={n.links} />
    </div>
  );
}
