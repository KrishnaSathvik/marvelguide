import type { CSSProperties } from "react";
import { Art } from "@/components/Art";
import { Lead, Row, SectionHead } from "@/components/ui";
import { C, COLLIDE, UNIS } from "@/content";

export function UniversesStep() {
  return (
    <>
      <SectionHead
        title="Three universes,"
        accent="one movie"
        lede="Marvel gives every universe a number. Doomsday brings together heroes from three of them. Here is who lives where."
      />
      <div className="chaps">
        {UNIS.map((u, i) => (
          <Row
            key={u.k}
            id={`uni-${u.k}`}
            index={i}
            className="uchap"
            style={{ "--uc": C[u.c] } as CSSProperties}
            media={
              <>
                <Art fit="contain" artKey={`uni-${u.k}`} alt={`${u.code}: ${u.tag}`} label={u.tag} icon="globe" color={C[u.c]} />
                <span className="ucode2">
                  <b>{u.code}</b>
                  <span>{u.tag}</span>
                </span>
              </>
            }
          >
            <h2>{u.h}</h2>
            <span className="w">Seen in: {u.seen}</span>
            <p>{u.what}</p>
            <p>
              <b>Who lives here:</b> {u.who}
            </p>
            <Lead title="Before Doomsday">{u.now}</Lead>
          </Row>
        ))}
      </div>
      <h2 className="h3" id="incursion">
        Why universes crash
      </h2>
      <p className="lede">
        When two universes get too close, their Earths appear in each other&apos;s sky and collide. Marvel calls this an incursion.
        One or both worlds are destroyed, so even heroes can end up on opposite sides.
      </p>
      <div className="collide" id="collide-box">
        <h3>How it got this bad</h3>
        <ol id="collide">
          {COLLIDE.map((c, i) => (
            <li key={c.h}>
              <span className="n">{i + 1}</span>
              <div>
                <b>{c.h}</b>
                <p>{c.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <article className="box" id="earth-1127" style={{ marginTop: 24 }}>
        <h3>The mystery world, Earth-1127</h3>
        <p>
          In Endgame: Encore, the X-Men&apos;s Earth starts to collide with a world called Earth-1127. Marvel hasn&apos;t said
          which world that is. Some fans think it&apos;s the home of Tobey Maguire&apos;s Spider-Man.
        </p>
      </article>
    </>
  );
}
