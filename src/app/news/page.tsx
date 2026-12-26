import type { Metadata } from "next";
import { Card } from "@/components/news/Card";
import { SpoilerNote } from "@/components/SpoilerNote";
import { SectionHead } from "@/components/ui";
import { NEWS } from "@/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Secret Wars News",
  description:
    "The latest on Avengers: Secret Wars and Doomsday, newest first: Doom's Christmas list, when filming starts, box office, and which rumors are true.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <main>
      <SpoilerNote>
        <b>Mind the spoilers.</b> Doomsday&apos;s surprises stay hidden here until you press Show spoiler. Doom&apos;s Christmas list
        does hint at who doesn&apos;t make it.
      </SpoilerNote>
      <section id="latest">
        <div className="wrap">
          <SectionHead
            title="Marvel"
            accent="news"
            lede="What's new with Secret Wars and Doomsday, newest first. Each story says how sure it is and where it came from."
          />
          <div className="newslist">
            {NEWS.map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
