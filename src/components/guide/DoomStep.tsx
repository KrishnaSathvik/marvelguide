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
        lede="Doom lost his family, and he blames Steve Rogers for it. Now he wants one world that he controls. Here's what the movie tells us."
      />
      <Cards items={DOOM_REVEALED} />
      <h2 className="h3" id="not-confirmed">
        What we still don&apos;t know
      </h2>
      <Cards items={DOOM_UNANSWERED} />
    </>
  );
}
