import { SectionHead } from "@/components/ui";

const KNOWN = [
  {
    id: "stolen",
    tag: "Official",
    cls: "canon",
    h: "Stolen lives",
    p: "Doom says the heroes have lived “stolen lives” and must give them back. Marvel hasn't explained exactly what he means.",
  },
  {
    id: "banner",
    tag: "Canon",
    cls: "canon",
    h: "Banner",
    p: "In Endgame: Encore, Doom tells Bruce Banner he's there to collect him. We don't yet know why.",
  },
  {
    id: "wanda",
    tag: "Canon",
    cls: "canon",
    h: "Wanda",
    p: "In VisionQuest, Doom awakens Wanda and tells her, “Your power will be mine.”",
  },
  {
    id: "multiverse",
    tag: "Canon",
    cls: "canon",
    h: "The multiverse",
    p: "The TVA is tracking thousands of incursions, including Earth-10005 colliding with the unidentified Earth-1127.",
  },
];

const READINGS = [
  {
    id: "save",
    h: "Doom may be trying to save the multiverse",
    p: "The incursions are real, and Victor appears to believe he is the person capable of solving them. The problem may be real even if Doom's solution is catastrophic.",
  },
  {
    id: "destinies",
    h: "“Stolen lives” may mean altered destinies",
    p: "Steve chose a life with Peggy, Loki escaped his original death, Wanda repeatedly altered reality around her family, and Love was restored through Eternity. Doom may see lives created or preserved through altered timelines as part of the multiverse's problem.",
  },
  {
    id: "wanda-power",
    h: "Wanda may power Doom's solution",
    p: "Secret Wars uses Molecule Man as a major source of Doom's reality-altering power. The MCU hasn't built that character, but it has built Wanda, and Doom explicitly wants her power. That doesn't mean Wanda literally becomes the MCU's Molecule Man.",
  },
  {
    id: "loki",
    h: "Loki may be part of the mechanism",
    p: "Loki is holding the branching multiverse together, and Marvel has said he is essential to this story. Doom may need access to what Loki controls, or Loki may have his own competing solution.",
  },
];

const LATER = [
  {
    id: "battleworld",
    h: "Doom may create Battleworld",
    p: "In the comics, collapsing universes are preserved as fragments of one patchwork reality before Secret Wars. With thousands of incursions already happening and Secret Wars next, the MCU may be heading toward its own version of Battleworld.",
  },
  {
    id: "wins",
    h: "Doom probably wins",
    p: "Secret Wars follows one year later. Like Infinity War leading into Endgame, Doomsday likely ends with the heroes failing to completely stop the villain and reality fundamentally changed.",
  },
];

const CLOSED = [
  {
    id: "tony",
    tag: "Debunked",
    cls: "debunked",
    h: "Doom is Tony Stark",
    p: "Kevin Feige says Robert Downey Jr. is playing Victor von Doom, not a Tony Stark variant.",
  },
  {
    id: "steve-caused",
    tag: "Not established",
    cls: "rumor",
    h: "Steve caused everything",
    p: "Steve's Endgame choice clearly matters, but Marvel hasn't said he alone caused the multiverse collapse.",
  },
  {
    id: "steve-loki",
    tag: "Very unlikely",
    cls: "rumor",
    h: "Steve is Loki",
    p: "Current footage shows Loki visiting Steve and Peggy separately.",
  },
  {
    id: "test-score",
    tag: "Unverified",
    cls: "rumor",
    h: "Doomsday tested better than Endgame",
    p: "No public score or reliable comparison has been released.",
  },
];

function Cards({ items }: { items: { id: string; tag: string; cls: string; h: string; p: string }[] }) {
  return (
    <div className="grid g2">
      {items.map((card) => (
        <article key={card.id} id={card.id} className="box rv">
          <div className="top">
            <h4>{card.h}</h4>
            <span className={`tag ${card.cls}`}>{card.tag}</span>
          </div>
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
        icon="crown"
        kicker="Step 5 · Doom"
        title="What does"
        accent="Doom want?"
        lede="Marvel hasn't revealed Victor's full plan. Here's what we know, and what it may point to."
      />
      <h2 className="h3 rv" id="known">
        What we know
      </h2>
      <Cards items={KNOWN} />

      <h2 className="h3 rv" id="could-mean">
        What it could mean
      </h2>
      <Cards
        items={READINGS.map((card) => ({ ...card, tag: "Theory", cls: "theory" }))}
      />
      <p className="why rv" id="franklin">
        <b>Other possibility.</b> Franklin Richards has reality-altering power in the comics and may also matter to Doom's
        plan, but Marvel hasn't shown enough yet.
      </p>
      <Cards items={LATER.map((card) => ({ ...card, tag: "Theory", cls: "theory" }))} />

      <h2 className="h3 rv" id="not-confirmed">
        Not confirmed
      </h2>
      <Cards items={CLOSED} />
    </>
  );
}
