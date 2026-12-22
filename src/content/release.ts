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
  captured: "Taken",
  "altered-memories": "New memories",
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
  summary: string;
};

export const FATES: Fate[] = [
  {
    id: "doom",
    name: "Victor von Doom",
    where: "Ruling the new world",
    status: "survived",
    sequel: "named-on-screen",
    certainty: "mcu-canon",
    summary:
      "He wins. The end card says God Emperor Doom will return in Avengers: Secret Wars. The film shows Tony Stark's face under the mask and does not explain it. Kevin Feige has said Doom is Victor von Doom, not a Tony Stark variant. That resemblance stays unanswered.",
  },
  {
    id: "steve",
    rosterId: "steve",
    name: "Steve Rogers",
    where: "Arena. Reports call him Nomad",
    status: "survived",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "Alive, and the film treats him as the one who still remembers. Some outlets call the arena fighter Nomad, others The Captain, after the comics. Reed's sermon names the fighting pits of Helios. The film does not put Steve in that sentence. Mjolnir no longer comes when he calls. Why is a reading, not a stated rule.",
  },
  {
    id: "tony-variant",
    name: "Tony Stark variant",
    where: "Crash-lands during the credits",
    status: "variant",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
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
    summary: "Alive, with white hair, sharing the court's rewritten memories. She is not shown remembering the fight.",
  },
  {
    id: "johnny",
    rosterId: "johnny",
    name: "Johnny Storm",
    where: "Doom's court",
    status: "altered-memories",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary: "Alive. His flame is burning inside his body, and he believes the new story.",
  },
  {
    id: "ben",
    rosterId: "ben",
    name: "Ben Grimm",
    where: "Doom's court",
    status: "altered-memories",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary: "Alive, stone gone black with molten cracks, with the same rewritten memories as the rest of the Four.",
  },
  {
    id: "thor",
    rosterId: "thor",
    name: "Thor",
    where: "Last seen on the steps of Doom's throne",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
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
    summary:
      "Dead before Steve and Thor arrive. The World Heart, the thing holding the branches of the World Tree in place, has been ripped out of his chest. The TVA around the tree is already wrecked. Marvel's Loki Instagram account lists Valhalla. That is official marketing, not a resurrection in the film.",
  },
  {
    id: "scott",
    rosterId: "scott",
    name: "Scott Lang",
    where: "Inside the Earth-828 cannon",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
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
    summary: "Doom catches him in the air and breaks his neck during the fight to overload the X-Men's cannon.",
  },
  {
    id: "nightcrawler",
    rosterId: "nightcrawler",
    name: "Nightcrawler",
    where: "The X-Men's jet",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary: "Wounded in the escape. Sam closes his eyes on the jet as Earth-10005 comes apart.",
  },
  {
    id: "steven",
    rosterId: "steven",
    name: "James Rogers",
    where: "The World Heart",
    status: "deceased",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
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
      "Doom's wife. She and their son die in a lab accident at the moment Steve arrives in their universe. Doom blames that arrival. Reports name the actor Sandra Hüller. The son is called Malachi in cast lists, not in a title card we are treating as dialogue.",
  },
  {
    id: "xavier",
    rosterId: "xavier",
    name: "Professor X",
    where: "Inside Sentry's mind, at Bob's house",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
      "A witch attacks him through the link he opened to steady Sentry. Most write-ups say he dies. A few leave him off the list. The credits dedicate the film to Patrick Stewart. The movie never holds on a body.",
  },
  {
    id: "cyclops",
    rosterId: "cyclops",
    name: "Cyclops",
    where: "Earth-10005, as the jet escapes",
    status: "presumed-deceased",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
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
    summary: "The jet leaves without her. No body is shown. A shapeshifter left off screen is a door the film did not close.",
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
      "Taken, and shown frozen with an arm in front of James before the sacrifice. She is not the arena prisoner. Whether she remembers any of it in the new world is not shown.",
  },
  {
    id: "franklin",
    name: "Franklin Richards",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary:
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
    summary: "Among the people Doom has already taken. Not shown in the new world, and not the same image as the Red Hulks in the Infinity Vision scene.",
  },
  {
    id: "strange",
    rosterId: "strange",
    name: "Doctor Strange",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Shown with the collected heroes. Reports tie an earlier capture tease to the Brand New Day re-release. He is not shown as Doom's sheriff. That role is the 2015 comic.",
  },
  {
    id: "wong",
    rosterId: "wong",
    name: "Wong",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Shown with Strange among the people Doom has taken.",
  },
  {
    id: "carol",
    rosterId: "carol",
    name: "Carol Danvers",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Listed with the people Doom already has. Reports say the helmet stays on, so the face is hard to be sure of.",
  },
  {
    id: "monica",
    name: "Monica Rambeau",
    where: "Collected by Doom",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Listed with Carol. Reports say her hands cover her face. The Marvels left her in an X-Men universe. That may not be the Earth-10005 this film destroys.",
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
      "A masked Spider-Man is in the room, which lines up with Peter standing the Thunderbolts up. He was not on Marvel's cast list beforehand. The scene is what the reports describe.",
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
    summary: "On screen in the opening with Deadpool, then shown in Doom's collection. Not on the pre-release cast list.",
  },
  {
    id: "sam",
    rosterId: "sam",
    name: "Sam Wilson",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "He goes into the black cloud after Joaquin and is later shown with the people Doom has taken. One outlet describes that group. It is not a roster card at the end.",
  },
  {
    id: "joaquin",
    rosterId: "joaquin",
    name: "Joaquin Torres",
    where: "Taken in the cloud over Latveria",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "He flies into the cloud and stops answering. Shown afterward with Sam among Doom's prisoners.",
  },
  {
    id: "shuri",
    rosterId: "shuri",
    name: "Shuri",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Shown with the group Doom pulls out of the fight. Not shown in the new world.",
  },
  {
    id: "mbaku",
    rosterId: "mbaku",
    name: "M'Baku",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Grouped with Shuri among the people Doom has taken.",
  },
  {
    id: "bucky",
    rosterId: "bucky",
    name: "Bucky Barnes",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Shown with the captured Avengers. Not the arena fighter. That is Steve.",
  },
  {
    id: "usagent",
    rosterId: "usagent",
    name: "John Walker",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Reported among the people pulled out of the fight.",
  },
  {
    id: "ghost",
    rosterId: "ghost",
    name: "Ava Starr",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "In the cannon fight in Talokan, and later reported among Doom's prisoners.",
  },
  {
    id: "redguardian",
    rosterId: "redguardian",
    name: "Alexei Shostakov",
    where: "Taken during the battle",
    status: "captured",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "With Johnny and Scott at the Earth-828 cannon, then reported among the prisoners.",
  },
  {
    id: "sentry",
    rosterId: "sentry",
    name: "Bob Reynolds",
    where: "Holding the last two Earths",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary:
      "He holds the worlds apart, then a witch reaches him through Xavier and the glow goes out. Last seen falling. He is not in Doom's court. A Void takeover is hinted at by the setup of the character, not stated by the film.",
  },
  {
    id: "yelena",
    rosterId: "yelena",
    name: "Yelena Belova",
    where: "Bob's mother's house",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "She puts a knife through a witch's mask. Reports differ on how badly she and Gambit are hurt. Not shown dying, and not shown in the new world.",
  },
  {
    id: "gambit",
    rosterId: "gambit",
    name: "Gambit",
    where: "Bob's mother's house, then the last collision",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Injured in the witch fight in at least one account. Not confirmed dead. Not shown captured.",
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
    summary: "Last seen holding the worlds apart with Shang-Chi and Namor. His Earth's destruction is shown earlier. His own death is not.",
  },
  {
    id: "namor",
    rosterId: "namor",
    name: "Namor",
    where: "Between the last two Earths",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Last seen drawing a column of ocean up to help hold the planets. One report says Doom took him. Others never say. The movie itself doesn't.",
  },
  {
    id: "kate",
    rosterId: "kate",
    name: "Kate Bishop",
    where: "Her apartment, with Cassie and Kamala",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary: "On screen when Scott calls Cassie. Not shown again before the collision. Missing is not the same as dead.",
  },
  {
    id: "cassie",
    rosterId: "cassie",
    name: "Cassie Lang",
    where: "Kate's apartment",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "mcu-canon",
    summary: "She gets the goodbye. She is not shown in the collision or in the new world.",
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
    summary: "Thor makes her stay, then dies promising he will come back. Her fate in the new world is not shown.",
  },
  {
    id: "attuma",
    rosterId: "attuma",
    name: "Attuma",
    where: "Talokan",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "Named on Disney's cast list and present for the cannon. Not shown after the ocean floods the gun.",
  },
  {
    id: "namora",
    rosterId: "namora",
    name: "Namora",
    where: "Talokan",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "reported",
    summary: "In the film with Attuma. Not shown after the cannon is destroyed.",
  },
  {
    id: "hawkeye",
    name: "Hawkeye",
    where: "Not shown in Doomsday",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "official",
    summary:
      "Clint Barton is not in the film. Marvel's Hawkeye Instagram account lists Battleworld. That is official marketing, not a movie appearance.",
  },
  {
    id: "natasha",
    name: "Black Widow",
    where: "Natasha Romanoff brand account",
    status: "unknown",
    sequel: "unconfirmed",
    certainty: "official",
    summary:
      "This is Natasha Romanoff's brand account, not Yelena. Natasha died on Vormir in Endgame. The Instagram location says Battleworld. That is official marketing, not a sign she is alive, and not a Doomsday appearance.",
  },
];

export type ExplainedChapter = {
  id: string;
  title: string;
  happened: string;
  matters: string;
  who: string;
  open: string;
  next: string;
};

/** An explainer, not a scene-by-scene transcript. */
export const EXPLAINED: ExplainedChapter[] = [
  {
    id: "crisis",
    title: "The multiverse crisis",
    happened:
      "The film opens in the middle of the collapse. A one-person pod gets clear of two Earths tearing each other apart. Then the X-Men's Earth and another world fail to save both: Magneto turns their bomb back on, and that other world burns. Reed Richards looks up from a baseball game on Earth-828 and sees two more Earths incoming. He has 36 hours.",
    matters:
      "Doomsday is not the start of the incursions. It is the end of them. Whatever Secret Wars does, it inherits a multiverse that is already almost gone.",
    who: "Tobey Maguire's Peter Parker, Wolverine, Deadpool, Magneto, Charles Xavier, and the pilot who is not identified until the credits.",
    open: "Whether anyone else escaped the first collision. The number Earth-1438 is something some viewers heard, not a title card.",
    next: "The pod comes back in the credits. That pilot is the film's bridge into the next movie.",
  },
  {
    id: "reed-plan",
    title: "Reed Richards' proposed solution",
    happened:
      "Reed and Doom built a plasma cannon for Earth-828 and split the key so neither could fire it alone. Reed's new plan is three cannons, one on each surviving Earth, fired together at a point between the planets to push them apart. Doom agrees. The Avengers, the Fantastic Four, Wakanda, Talokan, and the X-Men each take a piece of the work.",
    matters:
      "The heroes' plan requires every world to trust the others not to aim at them. Doom only needs that trust long enough to get inside it.",
    who: "Reed, Sue, Doom, Sam Wilson, and the three teams that power the cannons: Namor, Cerebro, and the Baxter Building's own gun.",
    open: "Nothing in the plan was false physics, as far as the film shows. It fails because Doom never meant to save all three worlds.",
    next: "Secret Wars starts from the failure of this plan, not from a lack of one.",
  },
  {
    id: "steve",
    title: "Steve Rogers' altered life",
    happened:
      "Steve and Peggy have been hiding on Earth-828 for twelve years with their son James. Loki moved them there after Endgame, to a universe with no Steve Rogers and no Peggy Carter, and told them a quiet life would keep the TVA away. He could not promise what came later. Reed's scan finds them because they do not vibrate at that universe's frequency.",
    matters:
      "This is the life Steve chose at the end of Endgame, with a place and a cost. Reed says their arrival did not start the crashes. If it had, the worlds would have hit the moment they landed.",
    who: "Steve, Peggy, James, Loki in the flashback, and Doom, who reads the boy's birthday card and says every deviation has consequences.",
    open: "Peggy asks Loki what \"technically safe\" means. The film answers with their son.",
    next: "Steve is the person the new world does not get to rewrite. That is the contrast with the 2015 comic, where Reed is the one who remembers.",
  },
  {
    id: "why-steve",
    title: "Doom's personal motivations",
    happened:
      "At the ruined TVA, Doom has left Steve a memory. The moment Steve's foot touches Earth-828, a shock hits Doom's lab and kills his wife and their son. Doom says he will destroy the multiverse that allowed it, and that Steve will help him. He also tells Reed, with the mask partly off, that Reed could not have saved him.",
    matters:
      "The comic Doom takes godhood to survive the Beyonders and then steals Reed's life. This Doom is after a debt he thinks Steve owes. The film keeps the rivalry with Reed. It puts the wound on Steve.",
    who: "Doom, Valeria, their son, Steve, and Reed, who still hands Doom the keys.",
    open: "Why Doom wears Tony Stark's face. Thor sees it. Doom says he has buried thousands of Starks. Feige has said this is Victor, not a Tony from another world. The movie never says how the faces match.",
    next: "God Emperor Doom in the next film is this man, with this grief, not a copy of the comic's motive.",
  },
  {
    id: "betrayal",
    title: "The betrayal of the heroes",
    happened:
      "Steve knocks Doom off the firing control and tells Reed that Doom started the incursions. Doom's witches seize the cannons. He turns the X-Men's gun on their own planet, kills Beast, and tells Reed the people he used Reed to kill were copies. He promises Sue and Franklin are safe, then takes Reed in a flash of green. The World Heart is already gone from Loki's chest. Thor finds the witch who was wearing Mobius's face.",
    matters:
      "Doom needed three Earths so the heroes would destroy one for him. His spell, he has decided, works when the last two worlds collide. Cooperation was the trap.",
    who: "Doom, the gold-masked witches, Reed, Steve, Thor, Xavier, and Beast.",
    open: "How much of the earlier crashes Doom caused, and how much he only steered. He takes the blame Steve hears. The movie never shows him taking the World Heart.",
    next: "The collected heroes, Wanda among them, are the cast he wants in the world he is about to write.",
  },
  {
    id: "failure",
    title: "The failure to prevent the collapse",
    happened:
      "Talokan destroys one cannon. Scott dies destroying the second. Thor cannot hold the third. Shang-Chi, Magneto, and Namor try to hold the last two planets apart, and Sentry actually does it, until a witch corrupts him through Xavier. In Latveria, Sue almost smothers Doom. A witch stops her. Thor rips the mask off and dies for the hesitation. Doom then takes James, not Steve, as the sacrifice the Heart needs.",
    matters:
      "Infinity War ends with a snap the heroes survive long enough to undo. This film ends with the collision. The last two branches of the World Tree go out.",
    who: "Scott, Cassie, Thor, Love, Sentry, Xavier, Sue, Steve, Peggy, and James.",
    open: "Sentry, Yelena, Gambit, Shang-Chi, Magneto, Namor, Kate, Kamala, and Cassie are not shown dying. Guesses about them are still guesses.",
    next: "The sacrifice is the spark. The next film has to decide whether that can be undone.",
  },
  {
    id: "new-world",
    title: "The world Doom makes",
    happened:
      "The two Earths collide. Doom raises the World Heart and the screen goes green. Mountains and oceans sit together as one planet. Reed, in white, praises God Emperor Doom and names Avalon, the Savage Land, and the fighting pits of Helios. Sue, Johnny, and Ben are there with new memories. Steve walks into an arena with a blade, and he remembers.",
    matters:
      "Fans call this planet Battleworld. The movie never says that word. It's the name from the comics. Reed naming three places is not the whole comic map.",
    who: "Reed, Sue, Johnny, Ben, Doom, and Steve.",
    open: "Who else remembers. Whether the spell can break. What the rules of a region are. The Red Hulks on dinosaurs are an extra credits scene, not a place the regular cut names.",
    next: "Those three names are the only places worth naming until Marvel shows more.",
  },
  {
    id: "setup",
    title: "The setup for Secret Wars",
    happened:
      "The credits dedicate the film to Patrick Stewart, then bring the opening pod down in a rocky valley. The hull says Stark Solutions. Tony Stark opens his eyes. A further scene shows a Red Hulk with a mohawk on a tyrannosaur, and an army of Red Hulks on dinosaurs. Opening weekend kept that shot on Infinity Vision screens. On December 21 Disney told theaters it can play on standard screens too. The last card says God Emperor Doom will return in Avengers: Secret Wars.",
    matters:
      "The sequel's two new pieces are a Stark who was not in the war, and a Hulk territory the comics-reading audience will recognize. Neither is explained.",
    who: "The Stark variant, Doom, and the Red Hulks in the extra credits scene.",
    open: "Whether that Tony knows he is a variant. Whether any of those Hulks is Thaddeus Ross. Whether the multiverse comes back. Kevin Feige has called Secret Wars a transition into a new era of Marvel films in 2028. That is not a promise of a reboot, and it is not a plot.",
    next: "December 17, 2027. Until then, those questions are what's left.",
  },
];

export type CreditScene = {
  id: string;
  title: string;
  who: string;
  body: string;
  note: string;
};

export const CREDITS: CreditScene[] = [
  {
    id: "dedication",
    title: "A dedication",
    who: "Everyone",
    body: "The credits open with a dedication to Patrick Stewart. It sits next to the disputed accounts of Xavier's death, and it does not by itself confirm the shot.",
    note: "On screen.",
  },
  {
    id: "stark",
    title: "The Stark variant",
    who: "Not the Tony who died in Endgame",
    body: "The pod from the opening falls out of the sky onto the new world. Stark Solutions is on the hull. Tony opens his eyes, and AC/DC's \"Back in Black\" starts. He is a survivor of a world that already ended, arriving after Doom has written a new one. The film does not say he remembers Doom, or that Doom remembers him.",
    note: "On screen in the main credits. Earth-1438 is only a reported hearing of the distress call.",
  },
  {
    id: "vision",
    title: "The Infinity Vision scene",
    who: "Red Hulks in a jungle",
    body: "Some premium screens add one more shot: a tyrannosaur's eye, then a Red Hulk with a mohawk riding it, then more Red Hulks on dinosaurs. Reed has already named the Savage Land. The 2015 Planet Hulk tie-in puts a gladiator story next to a land of Hulks and dinosaurs. The resemblance is strong. It does not mean that tie-in will be adapted, and it does not identify Ross.",
    note: "Opened as an Infinity Vision exclusive. On December 21 Disney told theaters the scene can play on standard screens too.",
  },
];

export const REVIEW_SNAPSHOT = {
  retrieved: "December 21, 2026",
  asOf: "Monday evening. Opening weekend is in",
  critics: {
    label: "Tomatometer",
    value: "39%",
    detail: "348 reviews. This is the share of reviews counted positive, not an average score out of 100.",
    href: "https://www.rottentomatoes.com/m/avengers_doomsday",
    source: "Rotten Tomatoes",
  },
  audience: {
    label: "Verified audience",
    value: "82%",
    detail: "25,000+ ratings on Rotten Tomatoes.",
    href: "https://www.rottentomatoes.com/m/avengers_doomsday",
    source: "Rotten Tomatoes",
  },
  metacritic: {
    label: "Metacritic",
    value: "38",
    detail: "Out of 100, from 58 critics.",
    href: "https://www.metacritic.com/movie/avengers-doomsday/",
    source: "Metacritic",
  },
  gap: {
    label: "Critics vs audience",
    value: "43",
    detail: "Points between the Tomatometer and the verified audience score.",
  },
  cinemascore: {
    label: "CinemaScore",
    value: "B",
    detail:
      "First Avengers film below an A. Same grade as Eternals, The Marvels, and Quantumania. Captain America: Brave New World is the MCU low, at B-.",
    href: "https://www.hollywoodreporter.com/movies/movie-news/avengers-doomsday-box-office-opening-day-record-spider-man-1236780686/",
    source: "The Hollywood Reporter",
  },
  posttrak: {
    label: "PostTrak",
    value: "3 stars",
    detail: "71% positive, 62% definite recommend. Endgame's definite recommend was 83%.",
    href: "https://deadline.com/2026/12/box-office-avengers-doomsday-dune-3-1237254065/",
    source: "Deadline",
  },
  previews: {
    label: "Domestic previews",
    value: "$75 million",
    detail:
      "Thursday previews from 4,020 North American theaters. That beat Spider-Man: Brand New Day's $72 million preview record.",
    href: "https://www.hollywoodreporter.com/movies/movie-news/avengers-doomsday-box-office-opening-previews-record-dune-1236780067/",
    source: "The Hollywood Reporter",
  },
  friday: {
    label: "Friday alone",
    value: "$105 million",
    detail: "First film to gross more than $100 million on an opening Friday, not counting Thursday previews.",
    href: "https://www.thewrap.com/creative-content/movies/avengers-doomsday-first-100-million-plus-box-office-friday/",
    source: "TheWrap",
  },
  openingDay: {
    label: "Opening day",
    value: "$180 million",
    detail: "Thursday previews plus Friday. Biggest domestic opening day ever, ahead of Brand New Day's $169.8 million.",
    href: "https://deadline.com/2026/12/box-office-avengers-doomsday-dune-3-1237254065/",
    source: "Deadline",
  },
  international: {
    label: "International",
    value: "$612.2 million",
    detail: "Disney's Monday figure, after an extra $2.2 million overseas. Sunday's estimate was $610 million.",
    href: "https://deadline.com/2026/12/box-office-international-avengers-doomsday-1237253293/",
    source: "Deadline",
  },
  worldwide: {
    label: "Worldwide",
    value: "$977.2 million",
    detail:
      "Second-biggest global opening ever, behind Endgame's $1.22 billion and ahead of Brand New Day's $932 million. Deadline expected the film to pass $1 billion by the end of Monday.",
    href: "https://deadline.com/2026/12/box-office-international-avengers-doomsday-1237253293/",
    source: "Deadline",
  },
  weekend: {
    label: "Opening weekend",
    value: "$365 million",
    detail:
      "Biggest domestic opening ever, ahead of Brand New Day's $360 million. Sunday was $85 million. Dune: Part Three opened to $78 million the same weekend.",
    href: "https://deadline.com/2026/12/box-office-avengers-doomsday-dune-3-1237254065/",
    source: "Deadline",
  },
};

/** What the film shows about Doom, kept separate from the pre-release readings. */
export const DOOM_REVEALED = [
  {
    id: "grief",
    h: "He lost his wife and son",
    p: "Valeria and their son die in his lab at the moment Steve arrives on Earth-828. Doom treats that as Steve's fault, even though Reed says the arrival did not cause the incursions.",
  },
  {
    id: "stolen-steve",
    h: "The stolen life is Steve's",
    p: "The trailer said the heroes had lived stolen lives. In the film that charge lands on Steve. He was supposed to put the Stones back and go home. He stayed with Peggy. Doom says Steve stole that life, and that Steve will help him end the multiverse that allowed it.",
  },
  {
    id: "debt",
    h: "He will not take his own family back",
    p: "Steve asks why Doom does not bring Valeria and their son back. Doom refuses. The grief stays. James turns twelve on the day Doom's son never reached, and Doom takes the boy as the sacrifice.",
  },
  {
    id: "cards",
    h: "He still writes the birthday cards",
    p: "For years Doom has sat alone writing cards his son will never read. James turns twelve today. Doom's boy never got that birthday. Now Steve will know what that feels like.",
  },
  {
    id: "pure-soul",
    h: "The world needs a pure soul",
    p: "Steve offers his own life if Doom spares everyone else. Doom needs James. Creating the world takes a pure soul, and he tells them the boy will live as the light of the new world.",
  },
  {
    id: "reed-save",
    h: "Reed could not save him",
    p: "At the school, Doom takes the mask partly off for Reed. Reed says he is sorry. Doom tells him there was nothing he could have done to save him.",
  },
  {
    id: "side-by-side",
    h: "He wants Reed beside him",
    p: "Reed begs him not to go after Sue and Franklin. Doom promises they are safe, then takes Reed and says they will be side by side again tomorrow. On the new world, Reed preaches for him.",
  },
  {
    id: "three",
    h: "He needed three Earths, then two",
    p: "Thor says the spell only works when the last two worlds collide. Doom had three. He went along with Reed's plan because he needed one of them gone.",
  },
  {
    id: "copies",
    h: "He does not want a multiverse of himself",
    p: "He tells Reed the people they killed were copies, and asks why there should be thousands of versions of him. One world, with the people he picked, is the plan.",
  },
  {
    id: "collect",
    h: "He collected the people with power",
    p: "He tells Sue he has been hunting gods and sorcerers across the multiverse, and that the Scarlet Witch gave him the most trouble. He also names the Beyonders. He wants Franklin, and he is already thinking about what he can teach him.",
  },
  {
    id: "heart",
    h: "The World Heart is the seed",
    p: "Loki is dead, and the World Heart is gone from his chest. Steve tells Reed that Doom started the incursions, and Doom takes that blame. The movie never shows him tearing the Heart out. He uses the last collision as the spark and James as the sacrifice. He says the boy will live as the light of the new world.",
  },
  {
    id: "face",
    h: "He looks like Tony. The film does not say why",
    p: "Thor rips the mask off and sees Stark's face. Doom says he has buried thousands of Starks. Feige has said this is Victor von Doom, not a Tony from another world. Both can be true. The movie never says how the faces match.",
  },
  {
    id: "court",
    h: "He rewrites the people he keeps",
    p: "Reed preaches for him. Sue, Johnny, and Ben believe Doom saved them. Steve is left awake, which reads as the punishment.",
  },
  {
    id: "comics",
    h: "This is not the comic's wound",
    p: "In the 2015 Secret Wars comic, Doom wants godhood to beat the Beyonders, then steals Reed's life, Sue, and the children. This film puts the wound on Steve. Doom does not take Reed's family. Reed becomes his preacher.",
  },
];

export const DOOM_UNANSWERED = [
  {
    id: "tony",
    tag: "Still open",
    cls: "debunked",
    h: "Doom is a Tony Stark variant",
    p: "The mask comes off. Thor sees Tony Stark's face. Doom says he has buried thousands of Starks. Feige still says this man is Victor von Doom, not a Tony from another world. The movie never says how the faces match.",
  },
  {
    id: "steve-caused",
    tag: "In the movie",
    cls: "canon",
    h: "Steve caused the incursions",
    p: "Reed says no. If Steve and Peggy had caused the crashes, the worlds would have hit when they arrived. Doom still blames that arrival for his family's death. One of those is about the multiverse. The other is about his family.",
  },
  {
    id: "beyonders",
    tag: "Still open",
    cls: "debunked",
    h: "Where the extra power came from",
    p: "Doom tells Sue he took power from gods, sorcerers, and the Beyonders. The movie does not show that. In the comics the Beyonders cause the incursions. This film does not say that.",
  },
  {
    id: "kang",
    tag: "Report",
    cls: "report",
    h: "He already beat Kang",
    p: "Reports describe a shattered Kang mask in Castle Doom, with Doom saying not everyone deserves to live. That reading is that he killed Kang off screen. The film does not confirm it.",
  },
  {
    id: "vault",
    tag: "Still open",
    cls: "debunked",
    h: "Did he drain the people he collected",
    p: "Wanda, Banner, Strange, Wong, Captain Marvel, Monica, Spider-Man, Deadpool, and Wolverine are held. Reports conflict on whether he took their power or only kept them for the new world.",
  },
];

export const DOOM_TRAILERS = [
  {
    id: "stolen",
    h: "Stolen lives",
    p: "Before release, Doom said the heroes had lived stolen lives and had to give them back.",
  },
  {
    id: "banner",
    h: "He came for Banner",
    p: "Endgame: Encore has Doom tell Bruce he is there to collect him.",
  },
  {
    id: "wanda",
    h: "He wanted Wanda's power",
    p: "VisionQuest ends with Doom waking her and saying her power will be his.",
  },
  {
    id: "sanctum",
    h: "He was taking anyone who could stop him",
    p: "A Brand New Day re-release scene, recorded off a cinema screen, has Strange say Doom is taking Banner, Captain Marvel, and Strange. That line is a fan translation of the recording.",
  },
];
