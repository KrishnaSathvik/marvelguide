import type { Metadata } from "next";
import { FateBoard } from "@/components/release/FateBoard";
import { Reveal } from "@/components/Reveal";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { doomsdayStepLabel } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Who Dies in Avengers: Doomsday?",
  description:
    "Where the Avengers: Doomsday characters ended up: survived, captured, unknown, or gone. A death here does not decide Secret Wars.",
  path: "/doomsday/fates",
});

export default function FatesPage() {
  return (
    <main>
      <section>
        <div className="wrap">
          <Reveal />
          <Crumb href="/guide/characters" parent="Doomsday" label={doomsdayStepLabel("/doomsday/fates")} path="/doomsday/fates" />
          <SectionHead
            icon="users"
            kicker="After the film"
            title="Where is"
            accent="everyone now?"
            lede="Who lived, who died, and who the movie never comes back to. Dying here does not mean they're out of Secret Wars."
          />
          <FateBoard />
          <Pager prev={{ href: "/doomsday/explained", title: "Ending explained" }} next={{ href: "/doomsday/reviews", title: "Reviews" }} />
        </div>
      </section>
    </main>
  );
}
