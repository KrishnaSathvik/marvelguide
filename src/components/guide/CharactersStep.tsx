import Link from "next/link";
import { Art } from "@/components/Art";
import { SectionHead } from "@/components/ui";
import { Roster } from "./Roster";

export function CharactersStep() {
  return (
    <>
      <SectionHead
        title="Who's in"
        accent="Doomsday"
        lede={
          <>
            Everyone Marvel announced, and where to meet them first. Seen the movie? <Link href="/doomsday/fates">See who&apos;s left</Link>,
            including the surprise appearances.
          </>
        }
      />
      <div className="doom" id="char-doom">
        <Art artKey="char-doom" alt="Doctor Doom" label="Doctor Doom" />
        <div className="tx">
          <h2>Doctor Doom</h2>
          <p>
            <b>Robert Downey Jr.</b> plays Victor von Doom, the villain. It&apos;s a new character, not Tony Stark. In the comics he is
            Reed Richards&apos; great rival. You first see him in the credits of The Fantastic Four: First Steps.
          </p>
        </div>
      </div>
      <Roster />
    </>
  );
}
