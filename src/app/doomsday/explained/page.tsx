import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { CREDITS, EXPLAINED } from "@/content/release";
import { doomsdayStepLabel } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Ending Explained",
  description:
    "What Avengers: Doomsday changes, from the incursions to the world Doom leaves behind, the credits scenes, and what it sets up for Secret Wars.",
  path: "/doomsday/explained",
});

export default function ExplainedPage() {
  return (
    <main>
      <section>
        <div className="wrap">
          <Reveal />
          <Crumb href="/guide/story" parent="Doomsday" label={doomsdayStepLabel("/doomsday/explained")} path="/doomsday/explained" />
          <SectionHead
            icon="book-open"
            kicker="After the film"
            title="Doomsday"
            accent="explained"
            lede="What happened, why it matters, the credits scenes, and what it leaves for Secret Wars. The movie never says the word Battleworld."
          />
          <div className="explain">
            {EXPLAINED.map((ch, i) => (
              <article key={ch.id} id={ch.id} className="box">
                <small>
                  {String(i + 1).padStart(2, "0")}
                </small>
                <h2>{ch.title}</h2>
                <h3>What happened</h3>
                <p>{ch.happened}</p>
                <h3>Why it matters</h3>
                <p>{ch.matters}</p>
                <h3>Who&apos;s in it</h3>
                <p>{ch.who}</p>
                <h3>Unanswered</h3>
                <p>{ch.open}</p>
                <h3>The next movie</h3>
                <p>{ch.next}</p>
              </article>
            ))}
          </div>
          <h2 className="h3" id="credits">
            Credits scenes
          </h2>
          <p className="lede">A dedication, then two scenes. Opening weekend kept the dinosaur shot on Infinity Vision. On December 21 Disney told theaters it can play on standard screens too.</p>
          <div className="grid g2">
            {CREDITS.map((scene) => (
              <article key={scene.id} id={scene.id} className="box">
                <h2>{scene.title}</h2>
                <p>
                  <b>{scene.who}.</b> {scene.body}
                </p>
                <p className="src">{scene.note}</p>
              </article>
            ))}
          </div>
          <Pager prev={{ href: "/guide/doom", title: "What does Doom want?" }} next={{ href: "/doomsday/fates", title: "Where is everyone now?" }} />
        </div>
      </section>
    </main>
  );
}
