/** Story copy for /secret-wars. Movie beats are public. Comics beats stay behind the comics gate. */

export type StoryChapter = {
  id: string;
  title: string;
  paras: string[];
};

export type StoryArt = { src: string; alt: string; cap: string; w: number; h: number };

/** The one picture above the comics gate, beside "What we know". */
export const KNOWN_ART: StoryArt = {
  src: "/sw/granov-doom.jpg",
  w: 1200,
  h: 675,
  alt: "Doctor Doom's metal mask under a green hood",
  cap: "Doctor Doom in the comics, by Adi Granov.",
};

/** What Doomsday leaves for the next movie. The full walk-through lives on /doomsday/explained. */
export const AFTER_DOOMSDAY: StoryChapter[] = [
  {
    id: "ending",
    title: "Where Doomsday leaves us",
    paras: [
      "Doom wins. The last two Earths crash, and he turns the pieces into one planet with himself as its god. The last card says God Emperor Doom will return.",
      "Reed, Sue, Johnny and Ben now think Doom saved them. Thor and Loki are dead.",
    ],
  },
  {
    id: "steve",
    title: "Steve still remembers",
    paras: [
      "Steve Rogers is the only one we see who remembers the old worlds. The last time we see him, he's walking into an arena to fight.",
      "Another Tony Stark crash-lands on the planet during the credits. We don't know how much he knows.",
    ],
  },
  {
    id: "new-world",
    title: "Three places to look out for",
    paras: [
      "Reed names three parts of the new world. There's Avalon, where the witches live, then the Savage Land and the fighting pits of Helios.",
      "The scene at the very end has Red Hulks riding dinosaurs, so that looks like the Savage Land.",
    ],
  },
];

/** What Marvel and the directors have said about the next movie. */
export const KNOWN: { h: string; p: string }[] = [
  { h: "The date", p: "It's out December 17, 2027, only in theaters." },
  { h: "Filming", p: "Directors Joe and Anthony Russo say it starts in the first week of January and ends in late April." },
  { h: "What it's like", p: "Joe Russo calls it “high fantasy” and says it'll be “completely unexpected.”" },
  { h: "The cast", p: "Only Doctor Doom is confirmed. Doom's Christmas list has close to 90 names on it, but that's just a fun post. It isn't a cast list." },
  { h: "What comes after", p: "Kevin Feige says this ends the Multiverse Saga, and then the movies go back to one universe." },
];

/** Every picture here is 16:9, so all the parts line up. */
export const COMICS_STORY: (StoryChapter & { art: StoryArt })[] = [
  {
    id: "1984",
    title: "The 1984 Secret Wars",
    art: {
      src: "/sw/comic-1984.webp",
      w: 1120,
      h: 630,
      alt: "Captain America, Wolverine, Hawkeye, She-Hulk and other heroes charging forward",
      cap: "The cover of Secret Wars #1, May 1984, by Mike Zeck.",
    },
    paras: [
      "The first Secret Wars came out in 1984. It has 12 issues, and Jim Shooter wrote it. A being called the Beyonder takes heroes and villains from Earth and drops them on Battleworld, a planet he built out of pieces. He tells them to fight, and says the winners get what they want.",
      "Doctor Doom steals the Beyonder's power and almost becomes a god, but his own pride ruins it. It's the first time in the comics that he gets that close. The 2015 story uses the planet and the name again, but not the contest.",
    ],
  },
  {
    id: "incursions",
    title: "The 2015 story starts with worlds crashing",
    art: {
      src: "/sw/comic-worlds-collide.webp",
      w: 1120,
      h: 630,
      alt: "Two teams of heroes face each other while two Earths overlap behind them",
      cap: "Two Earths meet on a cover for Secret Wars #1 (2015), by Jim Cheung.",
    },
    paras: [
      "Jonathan Hickman wrote the 2015 Secret Wars, and it grew out of his Avengers and New Avengers comics. Those are about incursions, when two Earths show up in each other's sky. If nobody does anything, both universes die. If one Earth gets destroyed first, both universes are saved.",
      "The Illuminati try to handle this in secret, but they can't stop it. The ones behind it are the Beyonders, beings from outside the universes. By the last issue of those comics, only Earth-616 and the Ultimate Universe, Earth-1610, are left. Then those two crash into each other, and that's Secret Wars #1.",
    ],
  },
  {
    id: "doom-power",
    title: "Doom takes the power",
    art: {
      src: "/sw/comic-god-doom.webp",
      w: 1120,
      h: 630,
      alt: "A giant statue of Doctor Doom's mask in a temple, with green lightning around it",
      cap: "Doom's temple in Secret Wars #2 (2015).",
    },
    paras: [
      "Doom, Doctor Strange and the Molecule Man kill the Beyonders. The Molecule Man takes their power and offers it to Strange first, but Strange says no. So Doom takes it.",
      "He saves pieces of the dead Earths and puts them together into one planet. He calls himself God Emperor Doom. Most people there only remember the life he gave them. Doctor Strange works as his sheriff, and he's one of the few who know what really happened.",
    ],
  },
  {
    id: "battleworld",
    title: "Battleworld",
    art: {
      src: "/sw/comic-battleworld.webp",
      w: 1120,
      h: 630,
      alt: "A planet covered in patches of different colors, each one a piece of a dead world",
      cap: "Battleworld, as drawn in Thors #4 (2015).",
    },
    paras: [
      "Every area is a leftover piece of a dead universe, and most of them have a baron in charge. A wall called the Shield holds back the places Doom doesn't want loose, like a land full of zombies. The police are all different versions of Thor.",
      "Sue Storm is Doom's wife here, and Franklin and Valeria think he's their father. That's Reed's family, and Doom stole it. Marvel's own guide to Secret Wars says being God wasn't enough for him, so he took Reed's life too.",
    ],
  },
  {
    id: "rafts",
    title: "The survivors wake up",
    art: {
      src: "/sw/comic-life-raft.webp",
      w: 1120,
      h: 630,
      alt: "Star-Lord, Thor, Captain Marvel and Spider-Man at the door of a life raft",
      cap: "Star-Lord, Thor, Captain Marvel and Spider-Man at their life raft in Secret Wars #3 (2015).",
    },
    paras: [
      "Eight years later, two life rafts show up. Reed, Black Panther and other survivors from Earth-616 are in one. Thanos, his Cabal and the Maker are in the other. The Maker is the Reed Richards of the Ultimate Universe. Miles Morales makes it too, because he hid on a ship before his world died.",
      "Strange tells the heroes the truth and hides them. Cyclops has the Phoenix Force and manages to hurt Doom, but Doom kills him. Strange gets the others away, and Doom kills him for it.",
    ],
  },
  {
    id: "war",
    title: "The war for the planet",
    art: {
      src: "/sw/comic-war.webp",
      w: 1120,
      h: 630,
      alt: "Dozens of heroes attack a giant Doctor Doom in space",
      cap: "Everyone against Doom on the cover of Secret Wars #7 (2015), by Alex Ross.",
    },
    paras: [
      "Battleworld starts to fall apart. A prophet starts a rebellion, and the Shield comes down, so the zombies get through. Black Panther finds an Infinity Gauntlet that Strange hid, and he and Namor go after Doom. The Shield was really Ben Grimm, and now he walks again. Then Franklin, who thinks Doom is his father, comes after him. Ben won't fight the boy, so Franklin kills him.",
      "Doom offers Thanos a place in his world. Thanos says no, so Doom rips his skeleton out. And Miles Morales gives the Molecule Man a hamburger. Remember the hamburger, because it matters at the end.",
    ],
  },
  {
    id: "reed",
    title: "Reed against Doom",
    art: {
      src: "/sw/reed-doom-fight.jpg",
      w: 1200,
      h: 675,
      alt: "Reed Richards and Doctor Doom fighting, with pieces of broken worlds around them",
      cap: "The last fight, on the cover of Secret Wars #9 (2015), by Alex Ross.",
    },
    paras: [
      "The Molecule Man takes away most of Doom's power so Doom and Reed can have a fair fight. Reed tells Doom the first thing he did with the power of a god was steal Reed's life, and Doom admits Reed would've done better. So the Molecule Man takes the power from Doom and gives it to Reed.",
      "Battleworld breaks apart, and Reed, Franklin and the Molecule Man start rebuilding the multiverse. The Molecule Man pays Miles back for that hamburger, so Miles and his family get a place in the main Marvel Universe. That's why he lives on Earth-616 now. Reed also heals Doom's face and gives him a new start. The last thing you see is Doom without his mask, laughing.",
    ],
  },
];

/** Side by side, one line for each difference. */
export const COMICS_VS_MOVIE: { h: string; comic: string; movie: string }[] = [
  { h: "Why the worlds crash", comic: "Beings called the Beyonders cause it.", movie: "Doom gets the blame, but the movie doesn't show how it started." },
  { h: "Why Doom does it", comic: "He's jealous of Reed and wants his life.", movie: "He lost his wife and son, and he blames Steve." },
  { h: "Reed Richards", comic: "He remembers everything and fights Doom.", movie: "His memories are changed, and he preaches for Doom." },
  { h: "Who remembers", comic: "Reed and a few others who got away.", movie: "Steve Rogers, and maybe the new Tony Stark." },
  { h: "Doctor Strange", comic: "He helps Doom and works as his sheriff.", movie: "He's Doom's prisoner." },
];
