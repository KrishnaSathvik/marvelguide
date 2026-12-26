import { SectionHead } from "@/components/ui";
import { WatchList } from "./WatchList";

export function WatchStep() {
  return (
    <>
      <SectionHead
        title="What to"
        accent="watch"
        lede="Pick a list and tick off what you've seen. Your progress is saved on this device."
      />
      <WatchList />
    </>
  );
}
