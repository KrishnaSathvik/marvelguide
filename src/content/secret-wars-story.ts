/** Story copy for /secret-wars. Movie beats are public. Comics beats stay behind the comics gate. */

export type StoryChapter = {
  id: string;
  title: string;
  paras: string[];
  art?: { src: string; alt: string; cap: string; tall?: boolean };
};

export const AFTER_DOOMSDAY: StoryChapter[] = [
  {
    id: "ending",
    title: "How Doomsday ends",
    paras: [
      "Doom wins. He had already torn the World Heart out of Yggdrasil, which is why the universes started crashing. His spell only finishes when the last two Earths collide. Earth-616 and Earth-828 hit. The multiverse as the movies knew it is gone.",
      "He needs more than the collision. The World Heart is the seed, and the spell takes James, Steve Rogers's son. Steve and Peggy are held there and cannot stop it. The screen goes green.",
      "Thor dies in Doom's castle. He rips the mask off, says \"Stark?\", and hesitates. Doom kills him. The movie shows Tony Stark's face under the mask and does not explain it. Kevin Feige has said the character is Victor von Doom. Why the face looks like Stark is still unanswered.",
    ],
  },
  {
    id: "new-world",
    title: "The world Doom builds",
    art: {
      src: "/sw/god-emperor.jpg",
      alt: "God Emperor Doom on the throne, with Reed Richards and Sue Storm beside him",
      cap: "The 2015 comic. The film's end card uses this name.",
    },
    paras: [
      "Pieces of the dead worlds lock together into one planet. Reed Richards, in white robes, preaches to a crowd. He says Doom raised this land, and he names the witch breed of Avalon, the red demons of the Savage Land, and the fighting pits of Helios. The crowd answers, \"May we be worthy.\"",
      "Coverage calls this planet Battleworld, after the comics. The movie never says that word. Kevin Feige told Entertainment Weekly to look at the comics, and he described Secret Wars as taking place on one planet. That is as close as Marvel has come to confirming the setting.",
      "Doom sits the throne in white, from the mask to the cape. The end card says God Emperor Doom will return in Avengers: Secret Wars.",
    ],
  },
  {
    id: "court",
    title: "Who is standing next to him",
    paras: [
      "The Fantastic Four are beside him, and they do not look like themselves. Sue's hair is white. Johnny is glowing. Ben's skin is black, with molten cracks. Reed is the one talking. They believe Doom saved them. The movie treats that as new memories, not a change of heart.",
      "Earlier, Doom had been collecting people who could stop him: Wanda, Banner, Strange, Wong, Carol, a masked Spider-Man, Deadpool, Wolverine, and others. The ending does not show where most of them woke up. The movie has not said the spell can be broken.",
    ],
  },
  {
    id: "steve",
    title: "Steve still remembers",
    paras: [
      "Steve Rogers is the one the ending treats as awake. He walks toward arena light with a blade. Den of Geek reports the crowd chanting Nomad. Other write-ups use that name too. In the comics, Nomad is a name Steve took after he put the shield down. Here it reads as a punishment: he kept his memory, and everyone else lost theirs.",
      "Mjolnir does not come when he calls. The movie does not explain why. Reed's sermon names the fighting pits of Helios. The movie never puts Steve inside that sentence.",
    ],
  },
  {
    id: "credits",
    title: "What the credits add",
    paras: [
      "The credits open with a dedication to Patrick Stewart. Then the ship from the first scene crash-lands on the new world. The side says Stark Solutions. Tony Stark opens his eyes. This is not the Tony who died in Endgame. One report says the distress call came from Earth-1438. That number is hard to hear, so treat it as a report.",
      "The extra credits shot is Red Hulks riding dinosaurs. Opening weekend kept it on Infinity Vision screens. On December 21 Disney told theaters it can play on standard screens too. Reed already named the Savage Land. The extra scene is the first look at that corner of the planet.",
    ],
  },
  {
    id: "leads",
    title: "How this leads to Secret Wars",
    paras: [
      "Doomsday is the collapse. Secret Wars is the movie set on what Doom built from the wreckage. The date is still December 17, 2027. Kevin Feige has said the studio has already started work and that the movie comes out next year. He also told New Rockstars that some Secret Wars shots were captured during Doomsday, and that full production starts at the top of the new year. After opening weekend, Variety reported Joe Russo saying they have not shot a frame of Secret Wars, and that production is set to begin in London in the new year. Those two comments do not match. Producer Louis D'Esposito, at a London fan event, put the camera start at January 6, with prep already underway at Pinewood. That January date is a report, not a Marvel.com posting. Anthony Russo, asked whether December 2027 is realistic, said all options are on the table. Feige has said he is confident the movie makes the date.",
      "The open questions are the story. Who still remembers the old worlds? Steve is shown remembering. The Tony who lands in the credits is the other obvious candidate, and the movie does not say what he knows. Can the rewritten memories break? Where did the collected heroes go? What are Avalon, the Savage Land, and Helios once the camera stays there?",
      "Fans are already tying Steve's arena and the Red Hulks to the 2015 Planet Hulk comic, where a Captain America fights for the Red King. That is a theory. Marvel has not said Secret Wars will follow that comic.",
    ],
  },
];

export const COMICS_STORY: StoryChapter[] = [
  {
    id: "1984",
    title: "The 1984 Secret Wars",
    art: {
      src: "/sw/doom-beyonder84.jpg",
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
      alt: "A labeled map of Battleworld from the 2015 Secret Wars comics",
      cap: "The 2015 map. The movie never uses this chart, and it never says the word.",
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
      alt: "Reed Richards and Doctor Doom fighting, with pieces of broken worlds around them",
      cap: "The last fight. The Molecule Man has stripped Doom's power so the two can meet as equals.",
    },
    paras: [
      "The Molecule Man strips most of Doom's power so Reed and Doom can fight as equals. Reed tells him the first thing he did with the power of a god was steal Reed's life. Doom admits Reed would have done better. The Molecule Man takes the power from Doom and gives it to Reed.",
      "Battleworld breaks. Reed, Franklin, and the Molecule Man start rebuilding the multiverse. Miles and his family are placed in the main Marvel Universe, which is why Miles lives on Earth-616 afterward. Reed heals Doom's face and leaves him a new start. The last image is Doom, unmasked, laughing.",
    ],
  },
];

export const COMICS_VS_MOVIE: string[] = [
  "The movie kept the skeleton. Worlds collide. Doom wins. One planet is built from the pieces. Memories are rewritten. Heroes stand beside him. Steve is left with a fight.",
  "The comics give the raft survivors their memories, and the last fight is Reed against Doom. The movie puts Reed in the pulpit and leaves Steve remembering. The comics have Strange as Doom's sheriff. Doomsday shows Strange among the people Doom collected, not at his side.",
  "The comics blame the Beyonders, and Doom's wound is envy: he wanted Reed's life. The movie blames Doom for tearing out the World Heart, and his wound is his wife and son, which he lays on Steve. Doomsday has Doom say he took power from gods, sorcerers, and Beyonders. It does not show that fight, and it never mentions the Molecule Man.",
  "Secret Wars can still follow the comic ending, or it can let Steve, the Tony from the credits, or someone else be the one who remembers. The movie has not chosen.",
];
