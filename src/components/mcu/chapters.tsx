import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Art } from "@/components/Art";
import { Spoiler } from "@/components/Spoiler";
import { Lead, Row, SectionHead, Tag } from "@/components/ui";
import {
  C,
  EARTHS,
  ENC,
  ORDERS,
  slug,
  TEAMS_E,
  TIERS,
  VILLAINS,
  VROWS,
  type EncRow,
} from "@/content";
import { SacredTimeline } from "./Diagrams";
import { Directory } from "./Directory";
import { FilmsGrid } from "./FilmsGrid";
import { SeriesGrid } from "./SeriesGrid";

/** Encyclopedia rows (legacy `rowsH` / `erow`). */
function EncRows({ rows }: { rows: EncRow[] }) {
  return (
    <div className="chaps">
      {rows.map((r, i) => (
        <Row
          key={r.id}
          id={r.id}
          index={i}
          className="erow"
          media={
            <>
              <Art artKey={`enc-${r.id}`} alt={r.sub ? `${r.title}: ${r.sub}` : r.title} label={r.title} icon="film" color={C.red} />
              {r.swatch && <span className="swatch" style={{ background: r.swatch }} />}
              <span className="cyr">{r.badge}</span>
            </>
          }
        >
          <div className="etop">
            <h2>{r.title}</h2>
            <Tag t={r.tag} />
          </div>
          {r.sub && (
            <span className="w">{r.sub}</span>
          )}
          {r.blocks.map(([h, p]) => (
            <Fragment key={h}>
              <h3 className="mini">{h}</h3>
              <p>{p}</p>
            </Fragment>
          ))}
          {r.lead && <Lead title={r.lead[0]}>{r.lead[1]}</Lead>}
          {r.spoiler && <InDoomsday>{r.spoiler}</InDoomsday>}
        </Row>
      ))}
    </div>
  );
}

/** What Doomsday does with this. Hidden until the visitor asks for it. */
function InDoomsday({ children }: { children: ReactNode }) {
  return (
    <div className="in-doomsday">
      <h3 className="mini">What happens in Doomsday</h3>
      <Spoiler>
        <p>{children}</p>
      </Spoiler>
    </div>
  );
}

function Why({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="why">
      <b>{label}</b>
      {children}
    </div>
  );
}

const SCALE = { universal: C.red, cosmic: C.purple, global: C.orange, street: C.blue };

function Villains() {
  return (
    <>
      <EncRows rows={VROWS} />
      <h2 className="h3">
        The most dangerous, ranked
      </h2>
      <div className="legend">
        <span>
          <i style={{ background: C.red }} />
          Threatens everything
        </span>
        <span>
          <i style={{ background: C.purple }} />
          Threatens planets
        </span>
        <span>
          <i style={{ background: C.orange }} />
          Threatens the world
        </span>
        <span>
          <i style={{ background: C.blue }} />
          Personal
        </span>
      </div>
      <div className="vlist">
        {VILLAINS.map((v, i) => (
          <div key={v.id} className="vrow" id={v.id}>
            <span className="rk">{i + 1}</span>
            <div>
              <b>{v.n}</b>
              <small>{v.p}</small>
            </div>
            <div className="vbar">
              <i style={{ "--w": `${v.w}%`, background: SCALE[v.sc] } as CSSProperties} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Teams() {
  return (
    <>
      <div className="grid g3">
        {TEAMS_E.map((t) => (
          <div key={t.id} className="box rv team-card team2" id={t.id} style={{ borderTop: `10px solid ${t.c}` }}>
            <Art artKey={`teamimg-${slug(t.n)}`} alt={t.n} label="Team" icon="users" color={t.c} sizes="(max-width: 640px) 100vw, 33vw" />
            <div className="top">
              <h4>{t.n}</h4>
              <span className="est" style={{ background: t.c }}>
                {t.e}
              </span>
            </div>
            <p>{t.p}</p>
            <div className="mem">{t.m}</div>
            <div style={{ marginTop: 12 }}>
              <Tag t={t.tg} />
            </div>
          </div>
        ))}
      </div>
      <Why label="One more team">There are also the Defenders (Daredevil, Jessica Jones, Luke Cage, Iron Fist), who fight crime at street level.</Why>
    </>
  );
}

/** Names in the ranking → picture key, and which part of it to show. The rest use `tier-<name>`. */
const TIER_ART: Record<string, [string, string?]> = {
  "Galactus (world-eater)": ["enc-villain-row-galactus"],
  "Scarlet Witch": ["dir-scarlet-witch"],
  "Doctor Doom": ["enc-villain-row-doom"],
  "Kang variants": ["enc-villain-row-kang"],
  Dormammu: ["enc-villain-row-dormammu"],
  "Captain Marvel": ["dir-captain-marvel"],
  Thanos: ["enc-villain-row-thanos", "34% 50%"],
  Hela: ["enc-villain-row-hela"],
  Thor: ["dir-thor"],
  "Doctor Strange": ["dir-doctor-strange"],
  Vision: ["dir-vision"],
  Hulk: ["dir-hulk"],
  "Captain America": ["dir-captain-america"],
  "Spider-Man": ["dir-spider-man"],
  "Black Panther": ["dir-black-panther-t-challa"],
  Wolverine: ["dir-wolverine"],
  "Shang-Chi": ["dir-shang-chi"],
  "Iron Man (armor)": ["dir-iron-man"],
  "Black Widow": ["dir-black-widow"],
  Hawkeye: ["dir-hawkeye"],
  Daredevil: ["dir-daredevil"],
};

function Power() {
  return (
    <>
      <div className="tiers">
        {TIERS.map(([name, sub, col, who], i) => (
          <div
            key={name}
            className="tier"
            id={`tier-${6 - i}`}
            style={{ "--tc": col, transitionDelay: `${i * 0.06}s` } as CSSProperties}
          >
            <div className="tl">
              <b>{name}</b>
              <small>{sub}</small>
            </div>
            <div className="who">
              {who.map((n) => {
                const [artKey, focus] = TIER_ART[n] ?? [`tier-${slug(n)}`];
                return (
                  <figure key={n} className="tier-face">
                    <Art artKey={artKey} focus={focus} alt={n} label="" icon="users" color={col} sizes="(max-width: 640px) 33vw, 190px" />
                    <figcaption>{n}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Multiverse() {
  return (
    <>
      <div className="grid g3">
        {EARTHS.map((e) => {
          const name = /^\d/.test(e.n) ? "Earth-" + e.n : e.n;
          return (
            <div key={e.id} className="box rv earth earth2" id={e.id} style={{ "--ec": e.c } as CSSProperties}>
              <Art artKey={`earthimg-${slug(e.n)}`} alt={`${name}: ${e.t}`} label="Universe" icon="globe" color={e.c} sizes="(max-width: 640px) 100vw, 33vw" />
              <div className="top">
                <span className="num">{name}</span>
                <Tag t={e.tg} />
              </div>
              <h4 style={{ marginTop: 8 }}>{e.t}</h4>
              <p>{e.p}</p>
              {e.spoiler && <InDoomsday>{e.spoiler}</InDoomsday>}
            </div>
          );
        })}
      </div>
      <EncRows rows={ENC["e-multiverse-rows"]} />
    </>
  );
}

const poster = (title: string): [string, string] => [`film-${slug(title)}`, title];

/** Eight posters for each way to watch, in the order you'd watch them. */
const ORDER_POSTERS: Record<string, [string, string][]> = {
  "order-absolute-beginner": [
    "Iron Man",
    "The Avengers",
    "Captain America: The Winter Soldier",
    "Guardians of the Galaxy",
    "Avengers: Infinity War",
    "Avengers: Endgame",
    "Spider-Man: No Way Home",
    "Deadpool & Wolverine",
  ].map(poster),
  "order-release-order": [
    "Iron Man",
    "The Incredible Hulk",
    "Iron Man 2",
    "Thor",
    "Captain America: The First Avenger",
    "The Avengers",
    "Iron Man 3",
    "Thor: The Dark World",
  ].map(poster),
  "order-chronological": [
    "Captain America: The First Avenger",
    "Captain Marvel",
    "Iron Man",
    "Iron Man 2",
    "The Incredible Hulk",
    "Thor",
    "The Avengers",
    "Thor: The Dark World",
  ].map(poster),
  "order-family-friendly": [
    "The Avengers",
    "Guardians of the Galaxy",
    "Avengers: Age of Ultron",
    "Ant-Man",
    "Spider-Man: Homecoming",
    "Black Panther",
    "Captain Marvel",
    "Spider-Man: Far From Home",
  ].map(poster),
  "order-ultimate-completionist": [
    poster("Captain America: The First Avenger"),
    poster("Doctor Strange"),
    poster("Black Panther"),
    poster("Avengers: Endgame"),
    ["series-loki-s1-2", "Loki"],
    ["series-what-if", "What If…?"],
    ["series-wandavision", "WandaVision"],
    poster("Shang-Chi and the Legend of the Ten Rings"),
  ],
};

function Orders() {
  return (
    <>
      <div className="orders">
        {ORDERS.map((o) => (
          <div key={o.id} className="box" id={o.id} style={{ borderTop: `10px solid ${o.c}` }}>
            <div className="top">
              <h2 className="order-name">{o.n}</h2>
              <span className="sub">{o.s}</span>
            </div>
            <p>{o.p}</p>
            <div className="order-posters">
              {ORDER_POSTERS[o.id]?.map(([artKey, title]) => (
                <Art key={artKey} artKey={artKey} alt={`${title} poster`} label={title} icon="film" color={o.c} sizes="(max-width: 700px) 25vw, 140px" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/** Page heading and intro. `seo` is the search title when the heading alone is too short. */
export const CHAPTER_META: Record<string, { title: string; seo: string; lede: string; /** For search results, when the page's own intro is too short. */ description?: string }> = {
  "e-mcu": {
    title: "What is the MCU?",
    seo: "What Is the MCU? Marvel's Movie Universe Explained",
    lede: "The Marvel Cinematic Universe is one long story told across Marvel Studios' movies and shows. Here's how it works.",
  },
  "e-phases": {
    title: "Phases and sagas",
    seo: "Marvel Phases in Order: All 6 MCU Phases Explained",
    lede: "Marvel groups its movies into six phases. Phases 1 to 3 are the Infinity Saga. Phases 4 to 6 are the Multiverse Saga, which ends with Secret Wars.",
  },
  "e-films": {
    title: "Every MCU film",
    seo: "All MCU Movies in Order of Release",
    lede: "Here are all 40 movies in the order they came out. You can filter by saga or phase.",
    description: "All 40 Marvel Studios movies in release order, from Iron Man to Avengers: Secret Wars. See the year and phase of each one, and filter by saga.",
  },
  "e-series": {
    title: "Every Disney+ series",
    seo: "Every Marvel Disney+ Series, Explained",
    lede: "The shows have been part of the story since 2021. Animated ones, like What If…?, take place in other universes.",
    description: "Every Marvel series on Disney+, from WandaVision and Loki to Daredevil: Born Again. What each one is about, and which ones matter for the movies.",
  },
  "e-stones": {
    title: "The Infinity Stones",
    seo: "The 6 Infinity Stones Explained",
    lede: "Here's what each of the six stones does, where it shows up and where it ends up.",
    description: "The names and powers of all six Infinity Stones: Space, Mind, Reality, Power, Time and Soul. What each one does and where it ends up.",
  },
  "e-infinity": {
    title: "Thanos and the Snap",
    seo: "Thanos, the Snap and the Blip Explained",
    lede: "Here's how Thanos wiped out half of all life, what the five years after were like, and how the Avengers brought everyone back.",
  },
  "e-heroes": {
    title: "All characters",
    seo: "MCU Characters List: 77 Heroes and Who Plays Them",
    lede: "77 heroes and allies from three universes. Pick a team, or search by name or actor.",
    description: "All the main Marvel movie heroes and allies in one list, with the actor who plays each one. Pick a team, or search by name.",
  },
  "e-villains": {
    title: "The villains",
    seo: "MCU Villains Ranked and Explained",
    lede: "Here's what each villain wanted and how it ended for them. Our ranking of the most dangerous ones is at the bottom.",
  },
  "e-teams": {
    title: "The teams",
    seo: "Every MCU Team: Avengers, X-Men, Fantastic Four and More",
    lede: "Here's who's on which team, from the Avengers to the X-Men.",
    description: "Who's on each Marvel team: the Avengers, New Avengers, Guardians of the Galaxy, Fantastic Four, X-Men, Illuminati and Young Avengers.",
  },
  "e-power": {
    title: "Who's strongest?",
    seo: "Strongest MCU Characters, Ranked",
    lede: "This is our own ranking, based on what each character has done on screen. You can disagree.",
    description: "Who's the strongest Marvel character in the movies? Our own ranking in six tiers, based on what each one has done on screen.",
  },
  "e-tva": {
    title: "The TVA and timelines",
    seo: "The TVA and the Sacred Timeline Explained",
    lede: "Here's who guards time, what a variant is and what Loki changed.",
    description: "What the TVA is in Marvel, how the Sacred Timeline works, what a variant is, and what Loki changed at the end of season 2.",
  },
  "e-multiverse": {
    title: "The multiverse",
    seo: "The MCU Multiverse Explained: Every Known Earth",
    lede: "Here's every universe we've seen so far, and how people get from one to another.",
    description: "Every universe the Marvel movies have shown so far, from Earth-616 to Earth-828, and how people get from one to another.",
  },
  "e-time": {
    title: "Time travel",
    seo: "How Time Travel Works in the MCU",
    lede: "These are the rules from Endgame, made simple. The main one is that you can't change your own past.",
    description: "The Avengers: Endgame time travel rules, made simple. Why you can't change your own past, and what happens when you try.",
  },
  "e-tech": {
    title: "Gear and magic objects",
    seo: "MCU Tech and Magic Objects Explained",
    lede: "These are the things the story keeps coming back to: Iron Man's suits, vibranium, Cap's shield, Thor's hammer and more.",
  },
  "e-orders": {
    title: "Watch orders",
    seo: "Best Order to Watch the MCU",
    lede: "There's no wrong order. Just pick the one that fits the time you have.",
    description: "The best order to watch the Marvel movies and shows: release order, story order, or a short list of about eight if you're new.",
  },
};

/** Chapter bodies by legacy chapter id. */
export const CHAPTER_BODY: Record<string, () => ReactNode> = {
  "e-mcu": () => <EncRows rows={ENC["e-mcu"]} />,
  "e-phases": () => (
    <>
      <div className="sagas">
        <div>
          <b>The Infinity Saga</b>
          <span>Phases 1 to 3, from 2008 to 2019. Thanos and the Infinity Stones.</span>
        </div>
        <div>
          <b>The Multiverse Saga</b>
          <span>Phases 4 to 6, from 2021 to 2027. Many universes, then Doomsday and Secret Wars.</span>
        </div>
      </div>
      <EncRows rows={ENC["e-phases"]} />
    </>
  ),
  "e-films": () => <FilmsGrid />,
  "e-series": () => <SeriesGrid />,
  "e-stones": () => (
    <>
      <EncRows rows={ENC["e-stones"]} />
      <Why label="Where are the Stones now?">
        Thanos destroyed all six Stones in the main timeline. The Avengers borrowed older ones during the Time Heist, and
        then Steve took those back to the times they came from.
      </Why>
    </>
  ),
  "e-infinity": () => <EncRows rows={ENC["e-infinity"]} />,
  "e-heroes": () => <Directory />,
  "e-villains": () => <Villains />,
  "e-teams": () => <Teams />,
  "e-power": () => <Power />,
  "e-tva": () => (
    <>
      <SacredTimeline />
      <EncRows rows={ENC["e-tva"]} />
    </>
  ),
  "e-multiverse": () => <Multiverse />,
  "e-time": () => <EncRows rows={ENC["e-time"]} />,
  "e-tech": () => <EncRows rows={ENC["e-tech"]} />,
  "e-orders": () => <Orders />,
};

/** One chapter: the heading, then the body. */
export function Chapter({ id }: { id: string }) {
  const meta = CHAPTER_META[id];
  const Body = CHAPTER_BODY[id];
  return (
    <div className="echap" id={id}>
      <SectionHead title={meta.title} lede={meta.lede} />
      <Body />
    </div>
  );
}
