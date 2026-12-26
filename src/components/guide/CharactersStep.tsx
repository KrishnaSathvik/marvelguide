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
            Here&apos;s everyone Marvel announced, and what to watch to meet them. Seen the movie? <Link href="/doomsday/fates">See who&apos;s left</Link>,
            including the surprise appearances.
          </>
        }
      />
      <div className="doom" id="char-doom">
        <Art artKey="char-doom" alt="Doctor Doom" label="Doctor Doom" />
        <div className="tx">
          <h2>Doctor Doom</h2>
          <p>
            <b>Robert Downey Jr.</b> plays Victor von Doom, the villain. He&apos;s a new character, not Tony Stark. In the comics, he&apos;s
            Reed Richards&apos; biggest rival. You first see him in the credits of The Fantastic Four: First Steps.
          </p>
        </div>
      </div>
      <Roster />
    </>
  );
}
