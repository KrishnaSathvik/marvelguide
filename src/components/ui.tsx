import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import { Icon } from "./Icon";

/* Small shared building blocks that mirror legacy markup/classes. */

const TAGS: Record<string, [string, string]> = {
  theory: ["theory", "Fan theory"],
  report: ["soft", "Report"],
  rumor: ["rumor", "Rumor"],
};

/** Says when something is not certain. Facts from the movies carry no label. */
export function Tag({ t }: { t?: string }) {
  const v = t && TAGS[t];
  if (!v) return null;
  return <span className={`tag ${v[0]}`}>{v[1]}</span>;
}

/** Page heading: a title, with part of it in red, and one or two plain sentences under it. */
export function SectionHead({
  title,
  accent,
  after,
  lede,
}: {
  title: string;
  /** Red part of the heading. */
  accent?: string;
  /** Heading text after the red part. */
  after?: string;
  lede?: ReactNode;
}) {
  return (
    <>
      <h1 className="h2">
        {title}
        {accent && (
          <>
            {" "}
            <span className="r">{accent}</span>
          </>
        )}
        {after && <> {after}</>}
      </h1>
      {lede && <p className="lede">{lede}</p>}
    </>
  );
}

/**
 * Tells search engines where this page sits. `path` is this page.
 * With `back`, visitors also get a link to the parent. Pages with a section bar don't need one.
 */
export function Crumb({ href, parent, label, path, back }: { href: string; parent: string; label: string; path: string; back?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: parent, item: absoluteUrl(href) },
      { "@type": "ListItem", position: 2, name: label, item: absoluteUrl(path) },
    ],
  };
  return (
    <>
      <script type="application/ld+json">{jsonLd(data)}</script>
      {back && (
        <Link className="back" href={href}>
          ← {back}
        </Link>
      )}
    </>
  );
}

type PagerLink = { href: string; title: string; top?: string } | null;

/** Back / Next pager at the bottom of each step (legacy `.pager`). */
export function Pager({ prev, next }: { prev: PagerLink; next: PagerLink }) {
  return (
    <nav className="pager" aria-label="Pages">
      {prev ? (
        <Link className="pv" href={prev.href} prefetch>
          <small>← {prev.top ?? "Back"}</small>
          <b>{prev.title}</b>
        </Link>
      ) : (
        <span className="pv sp" aria-hidden="true">
          <small>.</small>
          <b>.</b>
        </span>
      )}
      {next ? (
        <Link className="nx" href={next.href} prefetch>
          <small>{next.top ?? "Next"} →</small>
          <b>{next.title}</b>
        </Link>
      ) : (
        <span className="nx sp" aria-hidden="true">
          <small>.</small>
          <b>.</b>
        </span>
      )}
    </nav>
  );
}

/**
 * Alternating image/text row (legacy `.chap`): image on one side, text on the other, flipped on odd rows.
 * `media` is the image column contents (an <Art/> plus any badges).
 */
export function Row({
  id,
  index,
  className,
  style,
  media,
  children,
}: {
  id?: string;
  index: number;
  className?: string;
  style?: React.CSSProperties;
  media: ReactNode;
  children: ReactNode;
}) {
  return (
    <article id={id} className={["chap", className, index % 2 ? "flip" : ""].filter(Boolean).join(" ")} style={style}>
      <div className="cimg">{media}</div>
      <div className="ctx">{children}</div>
    </article>
  );
}

/** "How it leads to Doomsday" style callout inside a row (legacy `.lead`). */
export function Lead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="lead">
      <Icon name="arrow-right" />
      <div>
        <b>{title}</b>
        <p>{children}</p>
      </div>
    </div>
  );
}

/** Endings of two words or more that go red together. */
const RED_ENDING = /(Infinity Stones|Infinity Saga|the Snap|magic objects|Disney\+ series|Fantastic Four|the MCU\?|\S+)$/;

/** The page title with its last part in red, like every other heading on the site. */
export function RedEndHead({ title, lede }: { title: string; lede?: ReactNode }) {
  const accent = title.match(RED_ENDING)?.[0] ?? title;
  return <SectionHead title={title.slice(0, title.length - accent.length).trim()} accent={accent} lede={lede} />;
}
