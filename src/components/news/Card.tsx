import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Spoiler } from "@/components/Spoiler";
import type { NewsItem, NewsPara } from "@/content";

const TAG_CLASS: Record<NewsItem["tag"], string> = {
  Official: "canon",
  Canon: "canon",
  Confirmed: "soft",
  Report: "report",
  Unconfirmed: "rumor",
  Rumor: "rumor",
  Theory: "theory",
  Debunked: "debunked",
};

function Para({ p }: { p: NewsPara }) {
  if (typeof p === "string") return <p>{p}</p>;
  return (
    <p>
      <b>{p.label}</b> {p.text}
    </p>
  );
}

export function Sources({ links }: { links: NewsItem["links"] }) {
  if (!links.length) return null;
  return (
    <div className="src">
      Sources:{" "}
      {links.map((l) => (
        <SourceLink key={l.url} href={l.url}>
          {l.name}
        </SourceLink>
      ))}
    </div>
  );
}

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Card({ n }: { n: NewsItem }) {
  return (
    <article className={n.big ? "nc big rv" : "nc rv"} id={n.id}>
      <div className="top">
        <small className="d">{n.source}</small>
        <span className={`tag ${TAG_CLASS[n.tag]}`}>{n.tag}</span>
      </div>
      <h3>{n.title}</h3>
      {n.body.map((p, i) => (
        <Para key={i} p={p} />
      ))}
      {(n.spoiler || n.images) && (
        <Spoiler>
          {n.spoiler?.map((p, i) => (
            <Para key={i} p={p} />
          ))}
          {n.images && (
            <div className="ig-grid">
              {n.images.map((img) => (
                <figure key={img.src}>
                  <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" />
                </figure>
              ))}
            </div>
          )}
        </Spoiler>
      )}
      {n.spoilerList && (
        <Spoiler>
          <ul>
            {n.spoilerList.map((li) => (
              <li key={li}>{li}</li>
            ))}
          </ul>
        </Spoiler>
      )}
      <Sources links={n.links} />
    </article>
  );
}

export function RumorCard({ n }: { n: NewsItem }) {
  return (
    <div className="rm rv" id={n.id}>
      <span className={`tag ${TAG_CLASS[n.tag]}`}>{n.tag}</span>
      <h3 className="rmh">{n.title}</h3>
      {n.body.map((p, i) => (
        <Para key={i} p={p} />
      ))}
      <Sources links={n.links} />
    </div>
  );
}
