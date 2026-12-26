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
      "Doom wins. The last two Earths collide, and he turns the pieces into one planet with himself as its god. The last card says God Emperor Doom will return.",
      "Reed, Sue, Johnny and Ben now believe that Doom saved them. Thor and Loki are dead.",
    ],
  },
  {
    id: "steve",
    title: "Steve still remembers",
    paras: [
      "Steve Rogers is the only one shown remembering the old worlds. We last see him walking into an arena to fight.",
      "Another Tony Stark crash-lands on the planet during the credits. We don't know what he knows.",
    ],
  },
  {
    id: "new-world",
    title: "Three places to watch",
    paras: [
      "Reed names three parts of the new world: Avalon, home to witches; the Savage Land; and the fighting pits of Helios.",
      "The scene at the very end shows Red Hulks riding dinosaurs, which looks like our first visit to the Savage Land.",
    ],
  },
];

/** What Marvel and the directors have said about the next movie. */
export const KNOWN: { h: string; p: string }[] = [
  { h: "The date", p: "December 17, 2027, only in theaters." },
  { h: "Filming", p: "It starts in the first week of January and ends in late April, say directors Joe and Anthony Russo." },
  { h: "The feel", p: "Joe Russo calls it “high fantasy” and says it will be “completely unexpected.”" },
  { h: "The cast", p: "Only Doctor Doom is confirmed. Doom's Christmas list has close to 90 names on it, but it's a fun post and not a cast list." },
  { h: "What comes after", p: "Kevin Feige says it ends the Multiverse Saga, and that the movies then go back to one universe." },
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
      "The first Secret Wars is a 12-issue series from 1984, written by Jim Shooter. A being called the Beyonder pulls heroes and villains off Earth and drops them on a patchwork planet he built, Battleworld. He tells them to fight, and that the winners get what they want.",
      "Doctor Doom steals the Beyonder's power and nearly becomes a god. His own pride undoes it. That is the first time the comics put Doom that close to godhood. The 2015 story keeps the planet and the name, and throws out the contest.",
    ],
  },
  {
    id: "incursions",
    title: "The 2015 story starts with worlds colliding",
    art: {
      src: "/sw/comic-worlds-collide.webp",
      w: 1120,
      h: 630,
      alt: "Two teams of heroes face each other while two Earths overlap behind them",
      cap: "Two Earths meet on a cover for Secret Wars #1 (2015), by Jim Cheung.",
    },
    paras: [
      "Jonathan Hickman built the 2015 Secret Wars out of his Avengers and New Avengers runs. An incursion is two Earths appearing in each other's sky. If nobody acts, both universes die. Destroy one Earth, and the other universe lives.",
      "The Illuminati try to handle this in secret. They fail. The Beyonders, beings from outside the universes, are behind the collapse. By the last issue of that run, only Earth-616 and the Ultimate Universe, Earth-1610, are left. They crash into each other. That is Secret Wars #1.",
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
      "Doom, Doctor Strange, and the Molecule Man kill the Beyonders. The Molecule Man takes their power and offers it to Strange first. Strange refuses. Doom takes it.",
      "He saves scraps of the dead Earths and stitches them into one planet. He calls himself God Emperor Doom. Most people on that planet remember only the life he gave them. Doctor Strange is his sheriff, and one of the few who knows what happened.",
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
      "Each domain is a leftover piece of a dead universe, usually ruled by a baron. A wall called the Shield holds back the places Doom will not let loose, including a land of zombies. A police force of Thor variants keeps order.",
      "Sue Storm is Doom's wife. Franklin and Valeria believe he is their father. Reed's family is the life Doom stole. Marvel's own Secret Wars primer calls that the point of the theft: being God was not enough. He took Reed's life too.",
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
      "Eight years later, two life rafts turn up. One holds Reed, Black Panther, and other survivors of Earth-616. The other holds Thanos, his Cabal, and the Maker, the Reed Richards of the Ultimate Universe. Miles Morales hid on a ship before his world died.",
      "Strange tells the heroes the truth and hides them. Cyclops, carrying the Phoenix Force, wounds Doom. Doom kills him. Strange gets the others away. Doom kills Strange for it.",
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
      "Battleworld comes apart. A prophet raises a rebellion. The Shield falls and the zombies get through. Black Panther finds an Infinity Gauntlet Strange hid, and he and Namor march on Doom. Ben Grimm, who had been the Shield, walks again. Franklin, who thinks Doom is his father, kills him rather than fight the boy.",
      "Thanos refuses a place in Doom's order. Doom tears his skeleton out. Miles Morales gives the Molecule Man a hamburger. That small kindness matters at the end.",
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
      "The Molecule Man strips most of Doom's power so Reed and Doom can fight as equals. Reed tells him the first thing he did with the power of a god was steal Reed's life. Doom admits Reed would have done better. The Molecule Man takes the power from Doom and gives it to Reed.",
      "Battleworld breaks. Reed, Franklin, and the Molecule Man start rebuilding the multiverse. Miles and his family are placed in the main Marvel Universe, which is why Miles lives on Earth-616 afterward. Reed heals Doom's face and leaves him a new start. The last image is Doom, unmasked, laughing.",
    ],
  },
];

/** Side by side, one line for each difference. */
export const COMICS_VS_MOVIE: { h: string; comic: string; movie: string }[] = [
  { h: "Why the worlds crash", comic: "Beings called the Beyonders cause it.", movie: "Doom takes the blame for it, but the movie doesn't show how it began." },
  { h: "Why Doom does it", comic: "He is jealous of Reed and wants his life.", movie: "He lost his wife and son and blames Steve." },
  { h: "Reed Richards", comic: "He remembers everything and fights Doom.", movie: "His memory is changed, and he preaches for Doom." },
  { h: "Who remembers", comic: "Reed and a few others who escaped.", movie: "Steve Rogers. Maybe the new Tony Stark." },
  { h: "Doctor Strange", comic: "He helps Doom and becomes his sheriff.", movie: "He is Doom's prisoner." },
];
