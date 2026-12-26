import type { Metadata } from "next";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { MOVIE_FACTS, REVIEW_SNAPSHOT, type Score } from "@/content/release";
import { doomsdayNeighbors } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

const SNAP = REVIEW_SNAPSHOT;

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Reviews and Box Office",
  description: `${SNAP.people[0].value} of critics and ${SNAP.people[1].value} of the audience liked Avengers: Doomsday. It has made ${SNAP.money[0].value} worldwide so far. Checked ${SNAP.retrieved}.`,
  path: "/doomsday/reviews",
});

/** Red for a low score and green for a high one, so the split shows at a glance. */
const TONE: Record<string, string> = { Critics: "low", "Critics' average": "low", Audience: "high" };

function Scores({ items }: { items: Score[] }) {
  return (
    <div className="scores">
      {items.map((s) => (
        <article key={s.label} className={`score ${TONE[s.label] ?? ""}`}>
          <b>{s.value}</b>
          <h3>{s.label}</h3>
          <p>{s.detail}</p>
          <a href={s.href} target="_blank" rel="noopener noreferrer">
            {s.source}
          </a>
        </article>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <main>
      <section>
        <div className="wrap">
          <Crumb href="/guide/story" parent="Doomsday" label="Reviews" path="/doomsday/reviews" />
          <SectionHead
            title="Reviews and"
            accent="box office"
            lede={`Most critics didn't like it, but most of the audience did, and it's a huge hit. Last checked ${SNAP.retrieved}.`}
          />
          <p className="lede">{MOVIE_FACTS}</p>
          <h2 className="h3">What people think</h2>
          <Scores items={SNAP.people} />
          <h2 className="h3">Ticket sales</h2>
          <Scores items={SNAP.money} />
          <Pager {...doomsdayNeighbors("/doomsday/reviews")} />
        </div>
      </section>
    </main>
  );
}
