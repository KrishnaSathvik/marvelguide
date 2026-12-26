import { Art } from "@/components/Art";
import { ENCORE_STILL, PosterFrame, WANDA_STILL } from "@/components/EncorePosters";
import { Lead, Row, SectionHead } from "@/components/ui";
import { C, STORY } from "@/content";

const CHAPTER_STILL: Record<string, { src: string; alt: string }> = {
  "Loki finds Steve": { src: ENCORE_STILL, alt: "Steve Rogers and Peggy Carter in Avengers: Endgame: Encore" },
  "Doom wakes Wanda up": { src: WANDA_STILL, alt: "Wanda Maximoff waking in the VisionQuest finale" },
};

export function StoryStep() {
  return (
    <>
      <SectionHead
        title="The story"
        accent="so far"
        lede="Here's what happened from Endgame to Doomsday, in nine short parts. It stops before the movie, so there are no Doomsday spoilers."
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
                  <PosterFrame src={CHAPTER_STILL[s.h].src} alt={CHAPTER_STILL[s.h].alt} fit="cover" />
                ) : (
                  <Art
                    artKey={i < 6 ? `story-${i + 1}` : i === STORY.length - 1 ? "story-7" : `story-bridge-${i}`}
                    fit="cover"
                    alt={`${s.w}: ${s.h}`}
                    label={s.w}
                    icon={s.i}
                    color={C.red}
                  />
                )}
                <span className="cyr">{s.y}</span>
              </>
            }
          >
            <h2>
              {i + 1}. {s.h}
            </h2>
            <span className="w">{s.w}</span>
            <p>{s.what}</p>
            <p>{s.why}</p>
            <Lead title={i === STORY.length - 1 ? "What comes next" : "How it leads to Doomsday"}>{s.lead}</Lead>
          </Row>
        ))}
      </div>
    </>
  );
}
