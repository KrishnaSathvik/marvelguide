import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/Art";
import { SpoilerNote } from "@/components/SpoilerNote";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { CREDITS, EXPLAINED } from "@/content/release";
import { doomsdayNeighbors } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Ending Explained",
  description:
    "The ending of Avengers: Doomsday in plain words: why the worlds crash, what Doom wins, both credits scenes, and how it leads to Secret Wars.",
  path: "/doomsday/explained",
});

export default function ExplainedPage() {
  return (
    <main>
      <SpoilerNote />
      <section>
        <div className="wrap">
          <Crumb href="/guide/story" parent="Doomsday" label="Ending explained" path="/doomsday/explained" />
          <SectionHead
            title="Doomsday's"
            accent="ending, explained"
            lede="Doom wins. The last two Earths collide, and he turns what's left into one world that he rules. Here is how it gets there, in eight short parts."
          />
          <ul className="jumps" aria-label="On this page">
            <li>
              <a href="#new-world">Skip to the ending</a>
            </li>
            <li>
              <a href="#credits">Credits scenes</a>
            </li>
          </ul>
          <div className="chapters">
            {EXPLAINED.map((ch, i) => (
              <article key={ch.id} id={ch.id}>
                {ch.art && <Art artKey={ch.art.key} alt={ch.art.alt} label={ch.title} icon="film" sizes="(max-width: 700px) 100vw, 300px" />}
                <div>
                  <h2>
                    {i + 1}. {ch.title}
                  </h2>
                  {ch.paras.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {ch.still && (
                    <p className="still">
                      <b>Still a mystery</b>
                      {ch.still}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <h2 className="h3" id="credits">
            The credits scenes
          </h2>
          <p className="lede">There is a dedication and two scenes, so stay until the very end.</p>
          <div className="grid g3">
            {CREDITS.map((scene) => (
              <article key={scene.id} id={scene.id} className="box">
                <h3>{scene.title}</h3>
                <p>{scene.body}</p>
              </article>
            ))}
          </div>
          <p className="lede">
            Next: <Link href="/guide/doom">why Doom did it</Link>, or <Link href="/doomsday/fates">who&apos;s left</Link>.
          </p>
          <Pager {...doomsdayNeighbors("/doomsday/explained")} />
        </div>
      </section>
    </main>
  );
}
