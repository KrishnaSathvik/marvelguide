import Image from "next/image";
import Link from "next/link";
import { Spoiler } from "@/components/Spoiler";
import { Drawings } from "@/components/Zoom";
import { newsDate, type NewsItem, type NewsTag } from "@/content";

const TAG_CLASS: Record<NewsTag, string> = {
  Confirmed: "canon",
  Report: "soft",
  Rumor: "rumor",
  "Fan theory": "theory",
  "Not true": "debunked",
};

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
      <Body n={n} />
    </article>
  );
}

function Body({ n }: { n: NewsItem }) {
  return (
    <div className="body">
      <div className="top">
        <span className={`tag ${TAG_CLASS[n.tag]}`}>{n.tag}</span>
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
