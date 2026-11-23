import { SectionHead } from "@/components/ui";
import { WatchList } from "./WatchList";

export function WatchStep({ list }: { list?: string }) {
  return (
    <>
      <SectionHead
        icon="monitor-play"
        kicker="Step 2 · What to watch"
        title="The"
        accent="watch list"
        lede="Disney+'s official 15 are the Countdown collection. Deep cuts add Endgame: Encore and VisionQuest, which are not part of that 15. Mark titles as watched to track your progress."
      />
      <WatchList list={list} />
    </>
  );
}
