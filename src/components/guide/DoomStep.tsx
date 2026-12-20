import Link from "next/link";
import { SectionHead } from "@/components/ui";
import { DOOM_REVEALED, DOOM_TRAILERS, DOOM_UNANSWERED } from "@/content/release";

export function DoomStep() {
  return (
    <>
      <SectionHead
        icon="crown"
        kicker="Step 5 · Motive"
        title="What does"
        accent="Doom want?"
        lede="The trailers left a list. The movie answers why he does it, what he needed the collisions for, and still doesn't explain the face."
      />
      <h2 className="h3 rv" id="known">
        What the trailers had already said
      </h2>
      <div className="grid g2">
        {DOOM_TRAILERS.map((card) => (
          <article key={card.id} id={card.id} className="box rv">
            <h3>{card.h}</h3>
            <p>{card.p}</p>
          </article>
        ))}
      </div>
      <p className="why rv">
        <b>The face.</b> Feige has already said this is Victor von Doom. He is not being sold as a Tony from another world.
      </p>

      <h2 className="h3 rv" id="revealed">
        What the film shows
      </h2>
      <div className="grid g2">
        {DOOM_REVEALED.map((card) => (
          <article key={card.id} id={card.id} className="box rv">
            <h3>{card.h}</h3>
            <p>{card.p}</p>
          </article>
        ))}
      </div>
      <h2 className="h3 rv" id="not-confirmed">
        Still unanswered
      </h2>
      <div className="grid g2">
        {DOOM_UNANSWERED.map((card) => (
          <article key={card.id} id={card.id} className="box rv">
            <div className="top">
              <h3>{card.h}</h3>
              <span className={`tag ${card.cls}`}>{card.tag}</span>
            </div>
            <p>{card.p}</p>
          </article>
        ))}
      </div>
      <p className="why rv">
        <b>Keep going.</b> <Link href="/doomsday/explained#why-steve">Why he blames Steve</Link> is part of the ending.{" "}
        <Link href="/doomsday/fates#fate-doom">Where he ends up</Link> is with everyone else.
      </p>
    </>
  );
}
