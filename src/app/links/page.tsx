import type { Metadata } from "next";
import { SectionHead } from "@/components/ui";
import { LINKS } from "@/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Official Marvel Links: Trailer, Tickets and Disney+",
  description: "Official pages for Avengers: Doomsday and Secret Wars, the trailer, tickets, and where to watch on Disney+.",
  path: "/links",
});

export default function LinksPage() {
  return (
    <main>
      <section id="official">
        <div className="wrap">
          <SectionHead title="Official" accent="links" lede="Straight to Marvel, tickets, and where to watch." />
          <div className="links3">
            {LINKS.map((l, i) => (
              <a key={l.u} className="go" id={`link-${i}`} href={l.u} target="_blank" rel="noopener noreferrer">
                <b>{l.b}</b>
                <span>{l.s}</span>
                <span>{l.k}</span>
              </a>
            ))}
          </div>
          <p className="note">Unofficial fan project. Not affiliated with Marvel or Disney.</p>
        </div>
      </section>
    </main>
  );
}
