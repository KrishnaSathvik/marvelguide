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
        lede="What to watch before Secret Wars. Doomsday is in theaters, so the weekend list ends with it. The other lists are the titles that lead into that film. Mark titles as watched to track your progress."
      />
      <WatchList list={list} />
    </>
  );
}
