import Link from "next/link";
import { SectionHead } from "@/components/ui";
import { DOOM_REVEALED, DOOM_UNANSWERED, type MotiveCard } from "@/content/release";

function Cards({ items }: { items: MotiveCard[] }) {
  return (
    <div className="grid g2">
      {items.map((card) => (
        <article key={card.id} id={card.id} className="box">
          <h3>{card.h}</h3>
          <p>{card.p}</p>
        </article>
      ))}
    </div>
  );
}

export function DoomStep() {
  return (
    <>
      <SectionHead
        title="Why"
        accent="Doom did it"
        lede="He lost his family, he blames Steve Rogers, and he wants one world that he controls. Here is what the movie tells us."
      />
      <Cards items={DOOM_REVEALED} />
      <h2 className="h3" id="not-confirmed">
        What we still don&apos;t know
      </h2>
      <Cards items={DOOM_UNANSWERED} />
      <p className="lede">
        See also <Link href="/doomsday/explained">the ending explained</Link> and <Link href="/doomsday/fates">who&apos;s left</Link>.
      </p>
    </>
  );
}
