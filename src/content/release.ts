/**
 * Post-release facts for Avengers: Doomsday.
 * Pages, search, and the Watcher all read this file. A fate changed here shows up in each of those places.
 * Certainty follows the film recap in src/doomsday.md, with disputes from src/looseends.md kept visible.
 * The comics name "Battleworld" is not spoken in the film. Earth-1438 is a hard-to-hear report, not a title card.
 */

export type Certainty = "mcu-canon" | "official" | "comic-canon" | "reported" | "theory" | "unverified";

export const CERTAINTY_LABEL: Record<Certainty, string> = {
  "mcu-canon": "In the movie",
  official: "Official",
  "comic-canon": "From the comics",
  reported: "From reports",
  theory: "A theory",
  unverified: "Not checked",
};

export type FateStatus =
  | "survived"
  | "deceased"
  | "presumed-deceased"
  | "captured"
  | "altered-memories"
  | "unknown"
  | "variant";

export const FATE_LABEL: Record<FateStatus, string> = {
  survived: "Alive",
  deceased: "Died",
  "presumed-deceased": "Probably dead",
  captured: "Taken by Doom",
  "altered-memories": "Memories changed",
  unknown: "Unknown",
  variant: "Another version",
};

export type Fate = {
  id: string;
  /** Matches a card id in the Doomsday roster, when there is one. */
  rosterId?: string;
  name: string;
  where: string;
  status: FateStatus;
  /** A Doomsday death does not decide whether this actor, or another variant, is in Secret Wars. */
  sequel: "unconfirmed" | "named-on-screen";
  certainty: Certainty;
  /** Art key when there is no roster card. */
  art?: string;
  /** Crossed out on the Christmas list Robert Downey Jr. posted as Doom on December 25, 2026. */
  crossedOff?: true;
  /** One or two plain sentences, shown on the card. */
  summary: string;
  /** The longer answer, with what is disputed. Search and the Watcher read it. */
  detail: string;
};

export const fateArt = (f: Fate) => f.art ?? `char-${f.rosterId ?? f.id}`;

export const FATES: Fate[] = [
  {
    id: "doom",
    art: "char-doom",
    name: "Victor von Doom",
    where: "Ruling the new world",
    status: "survived",
    sequel: "named-on-screen",
    certainty: "mcu-canon",
    summary:
      "He wins. He rules the new world now, and the last card says he'll return in Secret Wars.",
    detail:
      "He wins. The end card says God Emperor Doom will return in Avengers: Secret Wars. The film shows Tony Stark's face under the mask and does not explain it. Kevin Feige has said Doom is Victor von Doom, not a Tony Stark variant. That resemblance stays unanswered.",
  },
  {
    id: "steve",
    rosterId: "steve",
    name: "Steve Rogers",
    where: "In an arena on the new world",
    status: "survived",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He's alive, and he's the only one we see who remembers the old worlds. The last time we see him, he's walking into an arena to fight.",
    detail:
      "Alive, and the film treats him as the one who still remembers. Some outlets call the arena fighter Nomad, others The Captain, after the comics. Reed's sermon names the fighting pits of Helios. The film does not put Steve in that sentence. Mjolnir no longer comes when he calls. Why is a reading, not a stated rule.",
  },
  {
    id: "tony-variant",
    art: "feature-tony",
    name: "Tony Stark variant",
    where: "Lands during the credits",
    status: "variant",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He's not the Tony who died in Endgame. His pod crash-lands on Doom's world during the credits, and he opens his eyes.",
    detail:
      "Not the Tony who died in Endgame. A Stark Solutions pod crash-lands on the new world and he wakes up. Some viewers heard the opening distress call say Earth-1438. That number is not on a title card, so it stays a report. How he fits against Doom is the point of the credits scene, and it is not explained.",
  },
  {
    id: "reed",
    rosterId: "reed",
    name: "Reed Richards",
    where: "At Doom's side in the new world",
    status: "altered-memories",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He's alive, but now he wears white robes and preaches for Doom. He thinks Doom saved everyone.",
    detail:
      "Alive, in white, leading a congregation that believes Doom saved them. He is not shown opposing Doom. In the 2015 comic, a different Reed spends the story trying to stop him. The film has not given this Reed that role.",
  },
  {
    id: "sue",
    rosterId: "sue",
    name: "Sue Storm",
    where: "Doom's court",
    status: "altered-memories",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "She's alive, with white hair now. She believes Doom's story too, and she doesn't remember the fight.",
    detail: "Alive, with white hair, sharing the court's rewritten memories. She is not shown remembering the fight.",
  },
  {
    id: "johnny",
    rosterId: "johnny",
    name: "Johnny Storm",
    where: "Doom's court",
    status: "altered-memories",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He's alive, and his flame burns inside him now. His memories have been changed.",
    detail: "Alive. His flame is burning inside his body, and he believes the new story.",
  },
  {
    id: "ben",
    rosterId: "ben",
    name: "Ben Grimm",
    where: "Doom's court",
    status: "altered-memories",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He's alive, but his stone has turned black with glowing cracks. His memories have been changed too.",
    detail: "Alive, stone gone black with molten cracks, with the same rewritten memories as the rest of the Four.",
  },
  {
    id: "thor",
    rosterId: "thor",
    name: "Thor",
    where: "Last seen on the steps of Doom's throne",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    crossedOff: true,
    summary:
      "He pulls off Doom's mask, sees Tony Stark's face and freezes. Doom kills him.",
    detail:
      "He tears the mask off, sees Stark's face, hesitates, and Doom puts a hole through his chest. He dissolves into gold sparks. The film treats that as death, with a glimpse of Love as he goes. Marvel's Thor Instagram account lists Valhalla. That is official marketing, not a resurrection in the film. Another Thor, or this one, can still be in Secret Wars. The film does not say.",
  },
  {
    id: "loki",
    rosterId: "loki",
    name: "Loki",
    where: "The World Tree",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    crossedOff: true,
    summary:
      "He's already dead when Steve and Thor find him, and the World Heart is gone from his chest.",
    detail:
      "Dead before Steve and Thor arrive. The World Heart, the thing holding the branches of the World Tree in place, has been ripped out of his chest. The TVA around the tree is already wrecked. Marvel's Loki Instagram account lists Valhalla. That is official marketing, not a resurrection in the film.",
  },
  {
    id: "scott",
    rosterId: "scott",
    name: "Scott Lang",
    where: "Inside the cannon on Earth-828",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    crossedOff: true,
    summary:
      "He shrinks inside the cannon to shut it down and dies in the blast, after saying goodbye to Cassie.",
    detail:
      "He shrinks into the cannon, pulls the plug as it fires, and dies in the blast. Cassie hears the goodbye. Marvel's Ant-Man Instagram account carries “Always eat your cake, don't put it off.” That is official marketing, not a hint that he survived.",
  },
  {
    id: "beast",
    rosterId: "beast",
    name: "Beast",
    where: "Xavier's School",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    crossedOff: true,
    summary:
      "Doom breaks his neck during the fight at the X-Men's school.",
    detail: "Doom catches him in the air and breaks his neck during the fight to overload the X-Men's cannon.",
  },
  {
    id: "nightcrawler",
    rosterId: "nightcrawler",
    name: "Nightcrawler",
    where: "The X-Men's jet",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    crossedOff: true,
    summary:
      "He gets hurt during the escape and dies on the X-Men's jet while their world falls apart.",
    detail: "Wounded in the escape. Sam closes his eyes on the jet as Earth-10005 comes apart.",
  },
  {
    id: "steven",
    rosterId: "steven",
    name: "James Rogers",
    where: "Given up to make the new world",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He's Steve and Peggy's son. Doom uses his life to make the new world.",
    detail:
      "Doom sacrifices Steve and Peggy's son, not Steve. James turns into light that flows into the World Heart as the last two Earths collide. A rescue, with his soul still inside the Heart, is a theory. The film plays the moment as loss.",
  },
  {
    id: "valeria",
    name: "Valeria von Doom",
    where: "Latveria, in a flashback",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "She's Doom's wife. She and their son die in his lab before the story starts, and Doom blames Steve.",
    detail:
      "Doom's wife. She and their son die in a lab accident at the moment Steve arrives in their universe. Doom blames that arrival. Reports name the actor Sandra Hüller. The son is called Malachi in cast lists, not in a title card we are treating as dialogue.",
  },
  {
    id: "xavier",
    rosterId: "xavier",
    name: "Professor X",
    where: "Inside Sentry's mind",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "A witch attacks his mind while he's helping Sentry. The directors said it was meant to be an ending for him, but the movie never shows a body.",
    detail:
      "A witch attacks him through the link he opened to steady Sentry. The movie never shows a body. Joe Russo told Collider on December 24 that it was always intended to be an ending for the character in this iteration, and that there are surprises in the next movie. The credits dedicate the film to Patrick Stewart.",
  },
  {
    id: "cyclops",
    rosterId: "cyclops",
    name: "Cyclops",
    where: "Earth-10005, as the jet escapes",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    crossedOff: true,
    summary:
      "He stays behind to hold off the Sentinels so the jet can leave. His world is destroyed.",
    detail:
      "He pulls off his visor, blasts the Sentinels, and stays behind so the jet can leave. Most accounts call that his death. One report still has him fighting as the planet breaks. His world is destroyed either way.",
  },
  {
    id: "mystique",
    rosterId: "mystique",
    name: "Mystique",
    where: "Earth-10005",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "The jet leaves without her while her world breaks apart. We don't see her die.",
    detail: "The jet leaves without her. No body is shown. A shapeshifter left off screen is a door the film did not close.",
  },
  {
    id: "tobey",
    rosterId: "tobey",
    name: "Peter Parker (Tobey Maguire)",
    where: "His Earth, in the opening",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "His world burns in the opening. We don't see him after that, but we don't see him die either.",
    detail:
      "He disarms the bomb. Magneto arms it again. Xavier watches that world burn. No body is shown, and he is not among the people Doom has collected. Presume he died with the world, and leave the door open.",
  },
  {
    id: "mobius",
    rosterId: "mobius",
    name: "Mobius",
    where: "The ruined TVA",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "The Mobius that Steve and Thor meet is a witch in disguise. The real one is never found.",
    detail:
      "The Mobius that Steve and Thor find is a witch in disguise. Thor kills that witch. The real Mobius is not shown alive. The likely reading is that he died in the attack. There is no body.",
  },
  {
    id: "peggy",
    rosterId: "peggy",
    name: "Peggy Carter",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "Doom takes her along with James. The movie doesn't show where she ends up.",
    detail:
      "Taken, and shown frozen with an arm in front of James before the sacrifice. She is not the arena prisoner. Whether she remembers any of it in the new world is not shown.",
  },
  {
    id: "franklin",
    art: "dir-franklin-richards",
    name: "Franklin Richards",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He's Reed and Sue's son. Doom has him and talks about teaching him. We don't see him on the new world.",
    detail:
      "Doom already has him, and says he is thinking about what he can teach him. Franklin is not shown in the new world. In the comics, Franklin helps rebuild the multiverse. The film has not said he will.",
  },
  {
    id: "wanda",
    rosterId: "wanda",
    name: "Wanda Maximoff",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "She's Doom's prisoner, and he says she gave him the most trouble. We don't see her on the new world.",
    detail:
      "Shown suspended while Doom says her power gave him the most trouble. She is not established as the ruler of anywhere. \"Witch-breed of Avalon\" is a line in Reed's sermon, not a caption over Wanda.",
  },
  {
    id: "hulk",
    rosterId: "hulk",
    name: "Bruce Banner",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He's one of Doom's prisoners. He isn't one of the Red Hulks in the credits.",
    detail: "Among the people Doom has already taken. Not shown in the new world, and not the same image as the Red Hulks in the Infinity Vision scene.",
  },
  {
    id: "strange",
    rosterId: "strange",
    name: "Doctor Strange",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He's one of Doom's prisoners. We don't see him on the new world.",
    detail: "Shown with the collected heroes. Reports tie an earlier capture tease to the Brand New Day re-release. He is not shown as Doom's sheriff. That role is the 2015 comic.",
  },
  {
    id: "wong",
    rosterId: "wong",
    name: "Wong",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He's one of Doom's prisoners too, and he's held with Doctor Strange.",
    detail: "Shown with Strange among the people Doom has taken.",
  },
  {
    id: "carol",
    rosterId: "carol",
    name: "Carol Danvers",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "She's listed as one of Doom's prisoners. Her helmet stays on, so we don't see her face.",
    detail: "Listed with the people Doom already has. Reports say the helmet stays on, so the face is hard to be sure of.",
  },
  {
    id: "monica",
    art: "dir-monica-rambeau",
    name: "Monica Rambeau",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "She's listed as a prisoner too, next to Carol. Her hands cover her face.",
    detail: "Listed with Carol. Reports say her hands cover her face. The Marvels left her in an X-Men universe. That may not be the Earth-10005 this film destroys.",
  },
  {
    id: "holland",
    rosterId: "holland",
    name: "Peter Parker (Tom Holland)",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "There's a masked Spider-Man with Doom's prisoners. The directors say the suit looks like Tom Holland's.",
    detail:
      "A masked Spider-Man is in the room, which lines up with Peter standing the Thunderbolts up. He was not on Marvel's cast list beforehand. Anthony Russo told Variety the suit certainly looks like Tom Holland's Spider-Man suit, which is not a casting announcement.",
  },
  {
    id: "deadpool",
    rosterId: "deadpool",
    name: "Deadpool",
    where: "Collected after the opening",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He's in the opening battle, and later he's one of Doom's prisoners.",
    detail:
      "On screen in the opening, left for dead with Wolverine, then shown among the people Doom collected. He was not on the pre-release cast list.",
  },
  {
    id: "wolverine",
    rosterId: "wolverine",
    name: "Wolverine",
    where: "Collected after the opening",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He fights next to Deadpool in the opening, and later he's a prisoner too.",
    detail: "On screen in the opening with Deadpool, then shown in Doom's collection. Not on the pre-release cast list.",
  },
  {
    id: "sam",
    rosterId: "sam",
    name: "Sam Wilson",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He follows Joaquin into the black cloud over Latveria. Later, we see him as a prisoner.",
    detail: "He goes into the black cloud after Joaquin and is later shown with the people Doom has taken. One outlet describes that group. It is not a roster card at the end.",
  },
  {
    id: "joaquin",
    rosterId: "joaquin",
    name: "Joaquin Torres",
    where: "Taken in the cloud over Latveria",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He flies into the black cloud and stops answering. Later, we see him as a prisoner.",
    detail: "He flies into the cloud and stops answering. Shown afterward with Sam among Doom's prisoners.",
  },
  {
    id: "shuri",
    rosterId: "shuri",
    name: "Shuri",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "Doom pulls her out of the final battle. We don't see her on the new world.",
    detail: "Shown with the group Doom pulls out of the fight. Not shown in the new world.",
  },
  {
    id: "mbaku",
    rosterId: "mbaku",
    name: "M'Baku",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "Doom takes him from the final battle along with Shuri.",
    detail: "Grouped with Shuri among the people Doom has taken.",
  },
  {
    id: "bucky",
    rosterId: "bucky",
    name: "Bucky Barnes",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "Doom takes him from the final battle with the other Avengers.",
    detail: "Shown with the captured Avengers. Not the arena fighter. That is Steve.",
  },
  {
    id: "usagent",
    rosterId: "usagent",
    name: "John Walker",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "Reports say he's one of the heroes Doom takes from the final battle.",
    detail: "Reported among the people pulled out of the fight.",
  },
  {
    id: "ghost",
    rosterId: "ghost",
    name: "Ava Starr",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "She fights at the cannon in Talokan. Reports say she's a prisoner after that.",
    detail: "In the cannon fight in Talokan, and later reported among Doom's prisoners.",
  },
  {
    id: "redguardian",
    rosterId: "redguardian",
    name: "Alexei Shostakov",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He fights next to Johnny and Scott. Reports say he's a prisoner after that.",
    detail: "With Johnny and Scott at the Earth-828 cannon, then reported among the prisoners.",
  },
  {
    id: "sentry",
    rosterId: "sentry",
    name: "Bob Reynolds",
    where: "Between the last two Earths",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He holds the last two Earths apart until a witch gets into his mind. The last time we see him, he's falling.",
    detail:
      "He holds the worlds apart, then a witch reaches him through Xavier and the glow goes out. Last seen falling. He is not in Doom's court. A Void takeover is hinted at by the setup of the character, not stated by the film.",
  },
  {
    id: "yelena",
    rosterId: "yelena",
    name: "Yelena Belova",
    where: "Bob's old house",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "She fights off a witch at Bob's old house, and the movie doesn't come back to her after that.",
    detail: "She puts a knife through a witch's mask. Reports differ on how badly she and Gambit are hurt. Not shown dying, and not shown in the new world.",
  },
  {
    id: "gambit",
    rosterId: "gambit",
    name: "Gambit",
    where: "Bob's old house",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He's in the same fight as Yelena. He may be hurt, but we don't see him die.",
    detail: "Injured in the witch fight in at least one account. Not confirmed dead. Not shown captured.",
  },
  {
    id: "shangchi",
    rosterId: "shangchi",
    name: "Shang-Chi",
    where: "Between the last two Earths",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He tries to hold the last two Earths apart until the Ten Rings give out. We don't see what happens to him.",
    detail:
      "The Ten Rings give out while he, Magneto, and Namor try to hold the planets apart. Nobody shows them dying. Outlets have guessed the collision kills them. The film does not. Marvel's Shang-Chi Instagram account lists Battleworld. That is official marketing, not a movie confirmation that he is there.",
  },
  {
    id: "magneto",
    rosterId: "magneto",
    name: "Magneto",
    where: "Between the last two Earths",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He helps hold the last two Earths apart. We don't see what happens to him.",
    detail: "Last seen holding the worlds apart with Shang-Chi and Namor. His Earth's destruction is shown earlier. His own death is not.",
  },
  {
    id: "namor",
    rosterId: "namor",
    name: "Namor",
    where: "Between the last two Earths",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He lifts the ocean to help hold the last two Earths apart. We don't see what happens to him.",
    detail: "Last seen drawing a column of ocean up to help hold the planets. One report says Doom took him. Others never say. The movie itself doesn't.",
  },
  {
    id: "kate",
    rosterId: "kate",
    name: "Kate Bishop",
    where: "Her apartment, with Cassie and Kamala",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "She's at home with Cassie and Kamala when Scott calls. We don't see her after that.",
    detail: "On screen when Scott calls Cassie. Not shown again before the collision. Missing is not the same as dead.",
  },
  {
    id: "cassie",
    rosterId: "cassie",
    name: "Cassie Lang",
    where: "Kate's apartment",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "She hears her dad say goodbye. We don't see her after that.",
    detail: "She gets the goodbye. She is not shown in the collision or in the new world.",
  },
  {
    id: "kamala",
    rosterId: "kamala",
    name: "Ms. Marvel",
    where: "Kate's apartment, with Cassie",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "She's with Kate and Cassie when Scott calls. We don't see her after that.",
    detail:
      "She is with Kate and Cassie when Scott calls. She is not shown again before the collision. Missing is not the same as dead. Marvel's Ms. Marvel Instagram account lists Battleworld. That is official marketing, not a movie confirmation that she is there.",
  },
  {
    id: "love",
    rosterId: "love",
    name: "Love",
    where: "Left behind when Thor leaves",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "Thor makes her stay behind and promises to come back. We don't see what happens to her.",
    detail: "Thor makes her stay, then dies promising he will come back. Her fate in the new world is not shown.",
  },
  {
    id: "attuma",
    rosterId: "attuma",
    name: "Attuma",
    where: "Talokan",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "He fights at the cannon in Talokan. We don't see him after the ocean floods it.",
    detail: "Named on Disney's cast list and present for the cannon. Not shown after the ocean floods the gun.",
  },
  {
    id: "namora",
    rosterId: "namora",
    name: "Namora",
    where: "Talokan",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "She fights next to Attuma in Talokan. We don't see her after the cannon falls.",
    detail: "In the film with Attuma. Not shown after the cannon is destroyed.",
  },
];

export type ExplainedChapter = {
  id: string;
  title: string;
  paras: string[];
  /** What the movie leaves open, when there is something. */
  still?: string;
  /** A frame from the official trailers and clips. All eight are 1120 x 630. */
  pic: { src: string; alt: string };
};

/** The ending in eight short parts. An explainer, not a scene-by-scene transcript. */
export const EXPLAINED: ExplainedChapter[] = [
  {
    id: "crisis",
    title: "The worlds are already crashing",
    pic: { src: "/ending/worlds.webp", alt: "One Earth explodes beside another in space" },
    paras: [
      "When Doomsday starts, most of the damage is already done. Two Earths tear each other apart, and one small pod gets away. Then the X-Men's Earth runs into another one. Magneto turns a bomb back on, and the other world burns.",
      "On Earth-828, where the Fantastic Four live, Reed Richards looks up and sees two more Earths coming. He has 36 hours.",
    ],
    still: "Who was in the pod? You find out in the credits.",
  },
  {
    id: "reed-plan",
    title: "Reed's plan to save three worlds",
    pic: { src: "/ending/plan.webp", alt: "The Fantastic Four stand in front of a screen with linked Earths while the other heroes listen" },
    paras: [
      "There are only three Earths left. Reed wants to fire a giant cannon from each one at the same moment and push them apart. Every team gets a job, and Doom says he'll help.",
      "The plan could've worked. It fails because Doom never wanted to save all three.",
    ],
  },
  {
    id: "steve",
    title: "The life Steve was living",
    pic: { src: "/ending/bike.webp", alt: "Steve Rogers teaches his son to ride a bike" },
    paras: [
      "After Endgame, Loki hid Steve and Peggy on Earth-828. That world never had a Steve or a Peggy of its own. They lived there quietly for twelve years with their son, James.",
      "Reed finds them because they don't belong in his universe. But he also says the crashes didn't start because they came there.",
    ],
  },
  {
    id: "why-steve",
    title: "Why Doom blames Steve",
    pic: { src: "/ending/painting.webp", alt: "Doctor Doom reaches up to a huge painting of a mother and her son" },
    paras: [
      "The moment Steve arrived on Earth-828, a shock hit Doom's lab and killed his wife and son. So Doom decides that a multiverse where this can happen shouldn't exist, and that Steve is going to help him end it.",
    ],
    still: "Why does Doom have Tony Stark's face? Marvel says he's Victor von Doom, not another Tony, but the movie never explains the face.",
  },
  {
    id: "betrayal",
    title: "Doom turns on everyone",
    pic: { src: "/ending/witches.webp", alt: "Doctor Doom walks down the steps of his hall, with three masked witches behind him" },
    paras: [
      "Steve figures out that Doom is behind the crashes. Doom's witches take over the cannons, and he fires the X-Men's cannon at their own planet. Beast dies trying to stop him.",
      "Doom needed one of the three Earths gone, because his spell only works when the last two crash. So the whole plan to work together was a trap.",
    ],
    still: "How did Doom get the World Heart? Loki is dead when they find him, and it's already gone. The movie never shows who took it.",
  },
  {
    id: "failure",
    title: "The heroes lose",
    pic: { src: "/ending/axe.webp", alt: "Doctor Doom stops Thor's axe with one hand" },
    paras: [
      "Scott Lang dies destroying one of the cannons. Sentry holds the last two Earths apart until a witch gets into his mind. Thor pulls off Doom's mask, sees Tony's face and hesitates, and Doom kills him.",
      "Steve offers his own life, but Doom takes James instead, because the spell needs a pure soul.",
    ],
    still: "We don't see a lot of the heroes die. The full list is on Who's left.",
  },
  {
    id: "new-world",
    title: "The world Doom makes",
    pic: { src: "/ending/tower.webp", alt: "Doctor Doom looks out over the land from his tower" },
    paras: [
      "The last two Earths crash and become one planet, and Doom is its god. Reed preaches for him now. Sue, Johnny and Ben think he saved them. Steve walks into an arena with a blade, and he still remembers everything.",
      "Fans call this planet Battleworld, like in the comics. The movie never says that name, but director Joe Russo has.",
    ],
    still: "Does anyone else remember? Can the spell be broken?",
  },
  {
    id: "setup",
    title: "What it sets up",
    pic: { src: "/ending/throne.webp", alt: "Doctor Doom sits alone on his throne" },
    paras: [
      "A different Tony Stark lands on Doom's world. Then the last card says God Emperor Doom will return in Avengers: Secret Wars, and that's out December 17, 2027.",
      "Kevin Feige says Secret Wars is the end of the Multiverse Saga, and that the movies go back to one universe after it.",
    ],
    still: "Does this Tony know anything about Doom?",
  },
];

export type CreditScene = { id: string; title: string; body: string };

export const CREDITS: CreditScene[] = [
  {
    id: "dedication",
    title: "For Patrick Stewart",
    body: "The credits start with a dedication to Patrick Stewart, who played Professor X. He died in October 2026, and this is his last film.",
  },
  {
    id: "stark",
    title: "Another Tony Stark",
    body: "The pod from the opening falls onto the new world. It says Stark Solutions on the side. Tony Stark opens his eyes, and \"Back in Black\" starts playing. He's not the Tony who died in Endgame.",
  },
  {
    id: "vision",
    title: "Red Hulks on dinosaurs",
    body: "An army of Red Hulks rides dinosaurs through a jungle. At first, only some premium screens had this scene, but since December 21 other theaters can show it too.",
  },
];

export type Score = { label: string; value: string; detail: string; href: string; source: string };

/** How long it is, who it's for, and Disney+. The Reviews page and search both read it. */
export const MOVIE_FACTS =
  "It's 2 hours and 30 minutes long and rated PG-13, so some of it may not be right for kids under 13. There's no Disney+ date yet.";

/** The one place for scores and box office. The page, search and the Watcher all read it. */
export const REVIEW_SNAPSHOT = {
  retrieved: "December 26, 2026",
  people: [
    {
      label: "Critics",
      value: "39%",
      detail: "The share of critics who liked it.",
      href: "https://www.rottentomatoes.com/m/avengers_doomsday",
      source: "Rotten Tomatoes",
    },
    {
      label: "Audience",
      value: "81%",
      detail: "The share of ticket buyers who liked it.",
      href: "https://www.rottentomatoes.com/m/avengers_doomsday",
      source: "Rotten Tomatoes",
    },
    {
      label: "Critics' average",
      value: "38",
      detail: "The average critic score, out of 100.",
      href: "https://www.metacritic.com/movie/avengers-doomsday/",
      source: "Metacritic",
    },
    {
      label: "Opening night grade",
      value: "B",
      detail: "That's what people gave it on their way out of the theater. It's the first Avengers movie to get below an A.",
      href: "https://www.hollywoodreporter.com/movies/movie-news/avengers-doomsday-box-office-opening-day-record-spider-man-1236780686/",
      source: "CinemaScore, via The Hollywood Reporter",
    },
  ] satisfies Score[],
  money: [
    {
      label: "Worldwide so far",
      value: "$1.28 billion",
      detail: "Through December 24. It passed $1 billion in six days.",
      href: "https://www.the-numbers.com/movie/Avengers-Doomsday-(2026)",
      source: "The Numbers",
    },
    {
      label: "US and Canada so far",
      value: "$519.7 million",
      detail: "Through December 24, so that's its first week.",
      href: "https://www.the-numbers.com/movie/Avengers-Doomsday-(2026)",
      source: "The Numbers",
    },
    {
      label: "Opening weekend",
      value: "$365 million",
      detail: "In the US and Canada. No movie has ever had a bigger opening weekend there.",
      href: "https://deadline.com/2026/12/box-office-avengers-doomsday-dune-3-1237254065/",
      source: "Deadline",
    },
    {
      label: "Opening day",
      value: "$180 million",
      detail: "In the US and Canada, with Thursday night shows. That's a record too.",
      href: "https://deadline.com/2026/12/box-office-avengers-doomsday-dune-3-1237254065/",
      source: "Deadline",
    },
  ] satisfies Score[],
};

export type MotiveCard = { id: string; h: string; p: string };

/** What the movie shows about why Doom does it. */
export const DOOM_REVEALED: MotiveCard[] = [
  {
    id: "grief",
    h: "He lost his wife and son",
    p: "Valeria and their son died in his lab at the moment Steve Rogers arrived on Earth-828. Doom kept writing birthday cards for his son for years after that.",
  },
  {
    id: "stolen-steve",
    h: "He blames Steve",
    p: "Steve was supposed to return the Infinity Stones and go home, but he stayed with Peggy. Doom says Steve stole that life, and that his own family paid for it.",
  },
  {
    id: "copies",
    h: "He wants one world, not thousands",
    p: "Doom tells Reed that the people who die are only copies. He asks why there should be thousands of versions of anyone. He wants one world with the people he picks.",
  },
  {
    id: "three",
    h: "He needed the last two Earths to crash",
    p: "His spell only works when the last two worlds crash. There were three left, so he joined Reed's plan to make sure one of them got destroyed.",
  },
  {
    id: "collect",
    h: "He took anyone who could stop him",
    p: "He spent years hunting gods and sorcerers, and he says Wanda gave him the most trouble. He also has Reed's son, Franklin, and wants to teach him.",
  },
  {
    id: "pure-soul",
    h: "He needed James",
    p: "To make the new world, he needs the World Heart and a pure soul. Steve offers himself, but Doom takes his son instead. He does it on the birthday that his own son never got to.",
  },
  {
    id: "court",
    h: "He keeps the people he picks",
    p: "Reed, Sue, Johnny and Ben wake up thinking Doom saved them. Steve still remembers, and that looks like his punishment.",
  },
  {
    id: "comics",
    h: "How the comics are different",
    p: "In the 2015 comic, Doom is jealous of Reed and takes his family for himself. In the movie, he's angry at Steve.",
  },
];

/** What the movie leaves open about him. */
export const DOOM_UNANSWERED: MotiveCard[] = [
  {
    id: "tony",
    h: "Why does he look like Tony Stark?",
    p: "Thor sees Tony's face under the mask, and Doom says he's buried thousands of Starks. Kevin Feige says he's Victor von Doom, not another Tony, but the movie never explains it.",
  },
  {
    id: "steve-caused",
    h: "Did Steve cause the crashes?",
    p: "Reed says no. If he had, the worlds would've crashed the day he got there. One of the directors also said Doom may have made up his proof against Steve.",
  },
  {
    id: "beyonders",
    h: "Where did his power come from?",
    p: "Doom says he took it from gods, sorcerers and the Beyonders. In the comics, the Beyonders are the ones destroying the multiverse, but the movie doesn't show them.",
  },
  {
    id: "vault",
    h: "What happened to his prisoners?",
    p: "He's holding Wanda, Hulk, Strange, Wong, Captain Marvel, Spider-Man, Deadpool and Wolverine. The movie doesn't show where they end up.",
  },
];
