import type { Metadata } from "next";
import { pageMeta, jsonLd } from "@/lib/seo";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Spoiler } from "@/components/Spoiler";
import { FAQ } from "@/content";
import { faqParts, faqPlain, isFaqLink, type FaqPart } from "@/lib/faq";
import { SectionHead } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Questions, Answered",
  description:
    "Who dies in Avengers: Doomsday? How many credits scenes are there? When is Secret Wars? Short answers to what fans ask most.",
  path: "/faq",
});

const groups = [...new Set(FAQ.map((q) => q.g))];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.filter((q) => !q.sp).map((q) => ({
    "@type": "Question",
    name: q.q,
    acceptedAnswer: { "@type": "Answer", text: faqPlain(q.a) },
  })),
};

function FaqAnchor({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** First time a destination appears it stays a link. Later copies are plain text. */
function firstTime(seen: Set<string>, href: string) {
  if (seen.has(href)) return false;
  seen.add(href);
  return true;
}

function AnswerText({ parts, seen }: { parts: FaqPart[]; seen: Set<string> }) {
  return parts.map((part, i) =>
    part.type === "link" && firstTime(seen, part.href) ? (
      <FaqAnchor key={i} href={part.href}>
        {part.label}
      </FaqAnchor>
    ) : (
      <Fragment key={i}>{part.type === "link" ? part.label : part.text}</Fragment>
    ),
  );
}

export default function FaqPage() {
  return (
    <main>
      <script type="application/ld+json">{jsonLd(faqSchema)}</script>
      <section id="faq">
        <div className="wrap">
          <SectionHead
            title="Your questions,"
            accent="answered"
            lede="Short answers to what fans ask most. The ones that give Doomsday away stay hidden until you press Show answer."
          />
          <div id="qas">
            <FaqAnswers />
          </div>
        </div>
      </section>
    </main>
  );
}

function FaqAnswers() {
  const seen = new Set<string>();
  return groups.map((g) => (
    <Fragment key={g}>
      <h2 className="h3">{g}</h2>
      <div className="grid g2">
        {FAQ.map((q, i) =>
          q.g !== g ? null : (
            <article key={q.q} className="qa" id={`faq-${i + 1}`}>
              <h3 className="qh">{q.q}</h3>
              <Answer q={q} seen={seen} />
            </article>
          ),
        )}
      </div>
    </Fragment>
  ));
}

/**
 * Spoiler answers wait behind a button. Their links sit under it.
 * A destination already linked higher on the page is left out.
 */
function Answer({ q, seen }: { q: (typeof FAQ)[number]; seen: Set<string> }) {
  const parts = faqParts(q.a);
  if (!q.sp) {
    return (
      <p>
        <AnswerText parts={parts} seen={seen} />
      </p>
    );
  }
  const links = parts.filter(isFaqLink).filter((part) => firstTime(seen, part.href));
  return (
    <>
      <Spoiler label="Show answer" style={{ margin: "4px 18px 16px" }}>
        <p style={{ padding: 0 }}>{faqPlain(q.a)}</p>
      </Spoiler>
      {links.length > 0 && (
        <p>
          {links.map((part, i) => (
            <Fragment key={part.href}>
              {i > 0 && " · "}
              <FaqAnchor href={part.href}>{part.label}</FaqAnchor>
            </Fragment>
          ))}
        </p>
      )}
    </>
  );
}
