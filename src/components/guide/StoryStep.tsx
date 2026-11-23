import { Art } from "@/components/Art";
import { ENCORE_STILL, PosterFrame, WANDA_STILL } from "@/components/EncorePosters";
import { Icon } from "@/components/Icon";
import { Lead, Row, SectionHead } from "@/components/ui";
import { C, STORY } from "@/content";

const CHAPTER_STILL: Record<string, { src: string; alt: string }> = {
  "The warning arrives": { src: ENCORE_STILL, alt: "Steve Rogers and Peggy Carter in Avengers: Endgame: Encore" },
  "The Scarlet Witch awakens": { src: WANDA_STILL, alt: "Wanda Maximoff waking in the VisionQuest finale" },
};

export function StoryStep() {
  return (
    <>
      <SectionHead
        icon="book-open"
        kicker="Step 1 · The story so far"
        title="How we got to"
        accent="the end of worlds"
        lede="From Endgame to the movie itself, in nine chapters. Each one is what happened on screen, why it mattered, and how it pushes the story toward Doomsday. What it may mean stays on the last step."
      />
      <div className="chaps">
        {STORY.map((s, i) => (
          <Row
            key={s.h}
            id={`story-${i + 1}`}
            index={i}
            media={
              <>
                {CHAPTER_STILL[s.h] ? (
                  <PosterFrame src={CHAPTER_STILL[s.h].src} alt={CHAPTER_STILL[s.h].alt} fit="contain" />
                ) : (
                  <Art
                    artKey={i < 6 ? `story-${i + 1}` : i === STORY.length - 1 ? "story-7" : `story-bridge-${i}`}
                    fit="contain"
                    alt={`${s.w}: ${s.h}`}
                    label="Scene still"
                    icon={s.i}
                    color={C.red}
                  />
                )}
                <span className="cnum">{String(i + 1).padStart(2, "0")}</span>
                <span className="cyr">{s.y}</span>
              </>
            }
          >
            <h3>{s.h}</h3>
            <span className="w">
              <Icon name="film" />
              {s.w}
            </span>
            <h5>What happened</h5>
            <p>{s.what}</p>
            <h5>Why it matters</h5>
            <p>{s.why}</p>
            <Lead title="How it leads to Doomsday">{s.lead}</Lead>
          </Row>
        ))}
      </div>
    </>
  );
}
