import type { ArtEntry } from "./art";

/**
 * Pictures kept in /public/mcu instead of the Supabase bucket. A key here wins over the same key in the `art` table.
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
  "quiz-doom": { src: "/sw/granov-doom.jpg", alt: "Doctor Doom in the comics" },
  "quiz-comics": { src: "/sw/comic-1984.webp", alt: "Marvel heroes in the first Secret Wars comic" },
  "quiz-2026": pic("brand-new-day", "Spider-Man swings over New York in Spider-Man: Brand New Day", "42% 35%"),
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
