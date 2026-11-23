import { Art } from "@/components/Art";
import { Icon } from "@/components/Icon";
import { SectionHead } from "@/components/ui";
import { Roster } from "./Roster";

export function CharactersStep() {
  return (
    <>
      <SectionHead
        icon="users"
        kicker="Step 4 · Characters"
        title="The"
        accent="players"
        lede="Confirmed cast, Scarlet Witch (canon setup in VisionQuest), rumored names, and Doctor Strange, who the actor has said is not part of this chapter. Each card says where to meet them first."
      />
      <div className="doom rv" id="char-doom">
        <Art artKey="char-doom" alt="Doctor Doom" label="Doctor Doom" />
        <div className="tx">
          <span className="kicker">
            <Icon name="crown" />
            The threat
          </span>
          <h3>Doctor Doom</h3>
          <p>
            <b style={{ color: "#fff" }}>Robert Downey Jr.</b> plays Victor von Doom, a completely new role for the actor
            who played Tony Stark. In the comics Doom is Reed Richards&apos; great rival, which is why{" "}
            <em>The Fantastic Four: First Steps</em> matters so much here: its mid-credits scene was his first tease.
          </p>
          <div className="acts" style={{ marginTop: 22 }}>
            <a
              className="btn"
              href="https://www.marvel.com/characters/doctor-doom-victor-von-doom"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="external-link" />
              Official profile
            </a>
            <a
              className="btn"
              href="https://www.marvel.com/movies/the-fantastic-four-first-steps"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="film" />
              Meet him in First Steps
            </a>
          </div>
        </div>
      </div>
      <Roster />
      <article className="box rv" id="not-listed" style={{ marginTop: 22 }}>
        <div className="top">
          <h4>Not on this roster</h4>
          <span className="tag rumor">Rumor</span>
        </div>
        <p>
          Wolverine and Deadpool are the stronger rumors. Earth-10005 is in the film, and their names have shown up in
          writing-credit reporting. A credit is not a casting announcement. Tom Holland is absent from the current
          official list. Tobey Maguire is a rumor tied to the unidentified Earth-1127.
        </p>
      </article>
    </>
  );
}
