import type { Metadata } from "next";
import Image from "next/image";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { CREDITS, EXPLAINED } from "@/content/release";
import { doomsdayNeighbors } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Ending Explained",
  description:
    "What happens at the end of Avengers: Doomsday, in plain words. Both credits scenes too, and how it all leads to Secret Wars. Contains spoilers.",
  path: "/doomsday/explained",
});

export default function ExplainedPage() {
  return (
    <main>
      <section>
        <div className="wrap">
          <Crumb href="/guide/story" parent="Doomsday" label="Ending explained" path="/doomsday/explained" />
          <SectionHead
            title="Doomsday's"
            accent="ending, explained"
            lede="Doom wins. The last two Earths crash, and he turns what's left into one world that he rules. Here's how that happens, in eight short parts."
          />
          <div className="chapters">
            {EXPLAINED.map((ch, i) => (
              <article key={ch.id} id={ch.id}>
                <Image src={ch.pic.src} alt={ch.pic.alt} width={1120} height={630} sizes="(max-width: 859px) 100vw, 520px" />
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
          <p className="lede">There's a dedication and two scenes, so stay until the very end.</p>
          <div className="grid g3">
            {CREDITS.map((scene) => (
              <article key={scene.id} id={scene.id} className="box">
                <h3>{scene.title}</h3>
                <p>{scene.body}</p>
              </article>
            ))}
          </div>
          <Pager {...doomsdayNeighbors("/doomsday/explained")} />
        </div>
      </section>
    </main>
  );
}
