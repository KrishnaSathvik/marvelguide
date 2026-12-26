import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { CharactersStep } from "@/components/guide/CharactersStep";
import { DoomStep } from "@/components/guide/DoomStep";
import { StoryStep } from "@/components/guide/StoryStep";
import { UniversesStep } from "@/components/guide/UniversesStep";
import { WatchStep } from "@/components/guide/WatchStep";
import { Crumb, Pager } from "@/components/ui";
import { SpoilerNote } from "@/components/SpoilerNote";
import { doomsdayNeighbors, findStep, GUIDE_STEPS } from "@/lib/routes";

const STEP: Record<string, { Body: ComponentType; seo: string; description: string }> = {
  story: {
    Body: StoryStep,
    seo: "The Story Before Avengers: Doomsday, Explained",
    description: "Everything that leads to Avengers: Doomsday in nine short chapters, from Endgame to VisionQuest. No spoilers for the movie.",
  },
  watch: {
    Body: WatchStep,
    seo: "What to Watch Before Avengers: Secret Wars",
    description:
      "Six titles for one weekend, Disney+'s own list of 15, or the extras. Pick a Marvel watch list and tick off what you've seen.",
  },
  universes: {
    Body: UniversesStep,
    seo: "Earth-616, Earth-828 and Earth-10005 Explained",
    description: "The three universes in Avengers: Doomsday in plain words: who lives where, and why universes crash into each other.",
  },
  characters: {
    Body: CharactersStep,
    seo: "Avengers: Doomsday Cast and Characters",
    description: "Every character Marvel announced for Avengers: Doomsday, who plays them, and what to watch to meet them first.",
  },
  doom: {
    Body: DoomStep,
    seo: "Why Does Doctor Doom Do It? His Plan Explained",
    description:
      "What Doctor Doom wants in Avengers: Doomsday, why he blames Steve Rogers, and why he looks like Tony Stark. Contains spoilers.",
  },
};

export function generateStaticParams() {
  return GUIDE_STEPS.map((s) => ({ step: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[step]">): Promise<Metadata> {
  const step = findStep((await params).step);
  return step
    ? pageMeta({
        title: STEP[step.slug].seo,
        description: STEP[step.slug].description,
        path: `/guide/${step.slug}`,
      })
    : {};
}

/** Every step is known at build time, so the page is sent whole instead of being filled in by a script. */
export default async function GuideStepPage({ params }: PageProps<"/guide/[step]">) {
  const step = findStep((await params).step);
  if (!step) notFound();
  const { Body } = STEP[step.slug];
  const href = `/guide/${step.slug}`;
  return (
    <main>
      {step.slug === "doom" && <SpoilerNote />}
      <section id={step.legacyId}>
        <div className="wrap">
          <Crumb href="/guide/story" parent="Doomsday" label={step.label} path={href} />
          <Body />
          <Pager {...doomsdayNeighbors(href)} />
        </div>
      </section>
    </main>
  );
}
