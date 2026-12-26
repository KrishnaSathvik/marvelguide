import type { Metadata } from "next";
import { FateBoard } from "@/components/release/FateBoard";
import { SpoilerNote } from "@/components/SpoilerNote";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { FATES } from "@/content/release";
import { doomsdayNeighbors } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Who Dies in Avengers: Doomsday? Every Character's Fate",
  description: `Who lives, who dies and who Doom takes in Avengers: Doomsday. All ${FATES.length} characters, with a photo and a short answer for each.`,
  path: "/doomsday/fates",
});

export default function FatesPage() {
  return (
    <main>
      <SpoilerNote />
      <section>
        <div className="wrap">
          <Crumb href="/guide/story" parent="Doomsday" label="Who's left" path="/doomsday/fates" />
          <SectionHead
            title="Who's"
            accent="left?"
            lede="Where everyone ends up after Doomsday. Only Doom is named for Secret Wars so far, and dying here doesn't rule anyone out."
          />
          <FateBoard />
          <Pager {...doomsdayNeighbors("/doomsday/fates")} />
        </div>
      </section>
    </main>
  );
}
