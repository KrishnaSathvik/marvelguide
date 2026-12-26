import type { ArtEntry } from "./art";

/**
 * Pictures kept in /public instead of the Supabase bucket. A key here wins over the same key in the `art` table.
 * `focus` is the part of the picture to keep in view when the frame crops it.
 */
const pic = (file: string, alt: string, focus?: string): ArtEntry => ({ src: `/mcu/${file}.webp`, alt, ...(focus ? { focus } : {}) });

export const LOCAL_ART: Record<string, ArtEntry> = {
  "enc-mcu-one": pic("iron-man", "Tony Stark in his Iron Man armor in Iron Man", "36% 50%"),
  "enc-mcu-feige": pic("feige", "Kevin Feige talks with Robert Downey Jr. on the set of Iron Man", "50% 50%"),
  "enc-mcu-rights": pic("spider-man", "Spider-Man at the airport in Captain America: Civil War", "20% 50%"),
  "enc-mcu-disney": pic("wandavision", "Wanda and Vision in WandaVision", "50% 50%"),
  "enc-phase-1": pic("phase-1", "The Avengers together in New York in The Avengers", "72% 50%"),
  "enc-phase-2": pic("phase-2", "Captain America and Thor in Avengers: Age of Ultron", "40% 50%"),
  "enc-phase-3": pic("phase-3", "Spider-Man, Iron Man, Drax and Star-Lord on Titan in Avengers: Infinity War", "27% 50%"),
  "enc-phase-4": pic("phase-4", "Three Spider-Men hug in Spider-Man: No Way Home", "62% 50%"),
  "enc-phase-5": pic("phase-5", "The Thunderbolts team, with Yelena and Bucky, in Thunderbolts*", "78% 50%"),
  "enc-phase-6": pic("phase-6", "Franklin Richards reaches up to Doctor Doom in The Fantastic Four: First Steps", "50% 50%"),
  "enc-inf-end": pic("snap", "Tony Stark holds up the Infinity Stones in Avengers: Endgame", "67% 50%"),
  "dir-shang-chi": pic("shang-chi", "Shang-Chi with the Ten Rings"),
  "enc-time-rules": pic("time-rules", "The Ancient One hands the Time Stone to Hulk in Avengers: Endgame", "40% 50%"),
  "enc-tva-variants": pic("loki-variants", "Loki with Classic Loki, an older version of himself", "44% 50%"),
  "enc-tva-loom": pic("loki-tree", "Loki holding the timelines at the end of Loki season 2", "50% 50%"),
  "enc-mv-cross": pic("portal", "America Chavez opens a star-shaped portal in Doctor Strange in the Multiverse of Madness", "14% 50%"),
  "enc-tech-vibranium": pic("panther-suit", "A Black Panther suit in Shuri's lab", "72% 50%"),
  "enc-villain-row-thanos": pic("thanos", "Thanos on Titan in Avengers: Infinity War", "36% 50%"),
  "teamimg-the-illuminati": pic("illuminati", "Captain Carter, Black Bolt, Captain Marvel and Mister Fantastic of the Illuminati"),
  "earthimg-616": pic("avengers-tower", "Avengers Tower in New York", "60% 50%"),
  "earthimg-838": pic("earth-838", "Doctor Strange looks out over New York on Earth-838", "50% 50%"),
  "earthimg-828": pic("baxter", "The Baxter Building on Earth-828", "50% 50%"),
  "earthimg-10005": pic("xmen", "Cyclops, Gambit and Beast in Avengers: Doomsday", "50% 50%"),
  "quiz-infinity-saga": { src: "/quiz/infinity-saga.webp", alt: "Scarlet Witch, Valkyrie and Korg join the last battle in Avengers: Endgame" },
  "quiz-heroes-and-villains": { src: "/quiz/heroes-and-villains.webp", alt: "Doctor Doom faces Thor's lightning in Avengers: Doomsday" },
  "quiz-artifacts": { src: "/quiz/artifacts.webp", alt: "One of Shang-Chi's Ten Rings in Avengers: Doomsday" },
  "quiz-guardians": { src: "/quiz/guardians.webp", alt: "The Guardians in Guardians of the Galaxy Vol. 3" },
  "quiz-multiverse": { src: "/quiz/multiverse.webp", alt: "Deadpool watches other movies' worlds on screens at the TVA" },
  "quiz-x-men": { src: "/quiz/x-men.webp", alt: "Cyclops fires a huge blast from his eyes in Avengers: Doomsday" },
  "quiz-fantastic-four": { src: "/quiz/fantastic-four.webp", alt: "The Fantastic Four in The Fantastic Four: First Steps" },
  "quiz-wakanda": { src: "/quiz/wakanda.webp", alt: "Shuri as Black Panther, with Ghost and Falcon, in Avengers: Doomsday" },
  "quiz-doctor-doom": { src: "/quiz/doctor-doom.webp", alt: "Doctor Doom with his arms crossed in the One World Under Doom comics" },
  "quiz-doomsday": { src: "/quiz/doomsday.webp", alt: "M'Baku shakes hands with the Thing in Avengers: Doomsday" },
  "quiz-wonder-man": { src: "/quiz/wonder-man.webp", alt: "Simon Williams in Wonder Man" },
  "quiz-comics": { src: "/quiz/comics.webp", alt: "A crowd of Marvel heroes in the Avengers comics" },
  "quiz-spider-man-2026": { src: "/quiz/spider-man-2026.webp", alt: "Spider-Man leans off an army truck in Spider-Man: Brand New Day" },
  "quiz-captain-america": { src: "/quiz/captain-america.webp", alt: "Sam Wilson with the shield in Captain America: Brave New World" },
  "tier-the-living-tribunal": pic("living-tribunal", "The Living Tribunal"),
  "tier-the-watchers": pic("watcher", "The Watcher in What If…?"),
  "tier-eternity": pic("eternity", "Eternity in Thor: Love and Thunder"),
  "tier-gorr": pic("gorr", "Gorr in Thor: Love and Thunder"),
  "tier-kingpin": pic("kingpin", "Kingpin"),
  "tier-jean-grey-phoenix": pic("jean-grey", "Jean Grey in X-Men: The Last Stand"),
};

/** Pictures from the `art` table that need a different part kept in view. */
export const LOCAL_FOCUS: Record<string, string> = {
  "enc-tva-anchor": "35% 50%",
  "enc-time-quantum": "60% 50%",
};
