/** Story copy for /secret-wars. Movie beats are public. Comics beats stay behind the comics gate. */

export type StoryChapter = {
  id: string;
  title: string;
  paras: string[];
  art?: { src: string; alt: string; cap: string; w: number; h: number; tall?: boolean };
};

/** What Doomsday leaves for the next movie. The full walk-through lives on /doomsday/explained. */
export const AFTER_DOOMSDAY: StoryChapter[] = [
  {
    id: "ending",
    title: "Where Doomsday leaves us",
    art: {
      src: "/sw/god-emperor.jpg",
      w: 1652,
      h: 800,
      alt: "God Emperor Doom on the throne, with Reed Richards and Sue Storm beside him",
      cap: "Doom as god and emperor in the 2015 comic.",
    },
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

export const COMICS_STORY: StoryChapter[] = [
  {
    id: "1984",
    title: "The 1984 Secret Wars",
    art: {
      src: "/sw/doom-beyonder84.jpg",
      w: 1200,
      h: 600,
      alt: "Secret Wars number 10 cover, Doctor Doom fighting the Beyonder",
      cap: "Secret Wars #10, February 1984. Doom against the Beyonder.",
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
      src: "/sw/sw1-ribic.jpg",
      w: 1232,
      h: 1900,
      alt: "Esad Ribic cover for Secret Wars 2015 number 1, heroes charging with Doctor Doom in front",
      cap: "Esad Ribic's cover for Secret Wars (2015) #1.",
      tall: true,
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
      src: "/sw/doom-throne-strange-sue.jpg",
      w: 1650,
      h: 928,
      alt: "Doctor Doom on the throne, Doctor Strange to one side and Sue Storm to the other",
      cap: "Strange stands with him. In this story, Strange is one of the few who knows the truth.",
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
      src: "/sw/battleworld-map.jpg",
      w: 1900,
      h: 915,
      alt: "A labeled map of Battleworld from the 2015 Secret Wars comics",
      cap: "The 2015 map. The movie doesn't show a map.",
    },
    paras: [
      "Each domain is a leftover piece of a dead universe, usually ruled by a baron. A wall called the Shield holds back the places Doom will not let loose, including a land of zombies. A police force of Thor variants keeps order.",
      "Sue Storm is Doom's wife. Franklin and Valeria believe he is their father. Reed's family is the life Doom stole. Marvel's own Secret Wars primer calls that the point of the theft: being God was not enough. He took Reed's life too.",
    ],
  },
  {
    id: "rafts",
    title: "The survivors wake up",
    paras: [
      "Eight years later, two life rafts turn up. One holds Reed, Black Panther, and other survivors of Earth-616. The other holds Thanos, his Cabal, and the Maker, the Reed Richards of the Ultimate Universe. Miles Morales hid on a ship before his world died.",
      "Strange tells the heroes the truth and hides them. Cyclops, carrying the Phoenix Force, wounds Doom. Doom kills him. Strange gets the others away. Doom kills Strange for it.",
    ],
  },
  {
    id: "war",
    title: "The war for the planet",
    art: {
      src: "/sw/panther-gauntlet.jpg",
      w: 618,
      h: 954,
      alt: "Black Panther wearing the Infinity Gauntlet, with Namor beside him",
      cap: "Black Panther and Namor march on Doom.",
      tall: true,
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
      cap: "The last fight. The Molecule Man has stripped Doom's power so the two can meet as equals.",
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
