export const POSTER_PAGE_SIZE = 20;

export type PosterShot = {
  path: string;
  /** Set when the file is not on TMDB, such as the eleven Doomsday posters. */
  src?: string;
  w: number;
  h: number;
  textless: boolean;
  title: string;
  year: number;
  mark?: string;
};

/** Doomsday one-sheets: the seven solos, then the eleven pairs, in the order they were posted. */
export const DOOM_POSTERS = [
  { id: "doom-poster-solo-steve", title: "Steve Rogers" },
  { id: "doom-poster-solo-thor", title: "Thor" },
  { id: "doom-poster-solo-doom", title: "Doctor Doom" },
  { id: "doom-poster-solo-yelena", title: "Yelena Belova" },
  { id: "doom-poster-solo-bucky", title: "Bucky Barnes" },
  { id: "doom-poster-solo-xavier", title: "Professor X" },
  { id: "doom-poster-solo-magneto", title: "Magneto" },
  { id: "doom-poster-doom", title: "Doctor Doom" },
  { id: "doom-poster-reed-xavier", title: "Reed & Xavier" },
  { id: "doom-poster-bucky-shangchi", title: "Bucky & Shang-Chi" },
  { id: "doom-poster-mbaku-nightcrawler", title: "M'Baku & Nightcrawler" },
  { id: "doom-poster-thor-steve", title: "Thor & Steve" },
  { id: "doom-poster-magneto-shuri", title: "Magneto & Shuri" },
  { id: "doom-poster-sam-cyclops", title: "Sam & Cyclops" },
  { id: "doom-poster-sue-namor", title: "Sue & Namor" },
  { id: "doom-poster-gambit-yelena", title: "Gambit & Yelena" },
  { id: "doom-poster-guardian-antman", title: "Red Guardian & Ant-Man" },
  { id: "doom-poster-loki-mystique", title: "Loki & Mystique" },
] as const;

/** One file per painting. Crops of the same Secret Wars art stay off this list. */
export const SECRET_WARS_POSTERS = [
  { file: "sw1-ribic.jpg", title: "Secret Wars #1", year: 2015, w: 1596, h: 2462 },
  { file: "sw1-textless.jpg", title: "Secret Wars #1", year: 2015, w: 1200, h: 1845, textless: true },
  { file: "alexross-sw4.jpg", title: "Secret Wars #4", year: 2015, w: 750, h: 1153 },
  { file: "sw9-textless.jpg", title: "Reed and Doom", year: 2015, w: 1200, h: 1845, textless: true },
  { file: "omnibus-alexross.jpg", title: "Secret Wars omnibus", year: 2015, w: 1200, h: 923 },
  { file: "fan-poster2.jpg", title: "Avengers: Secret Wars", year: 2024, w: 1280, h: 1956 },
  { file: "fan-poster1.jpg", title: "Avengers: Secret Wars cast", year: 2024, w: 1920, h: 2775 },
  { file: "battleworld-map.jpg", title: "Battleworld", year: 2015, w: 2000, h: 963 },
  { file: "doom-beyonder84.jpg", title: "Secret Wars #10", year: 1984, w: 1200, h: 600 },
  { file: "thors-xl.jpg", title: "Thors", year: 2015, w: 900, h: 1412 },
  { file: "panther-gauntlet.jpg", title: "Black Panther and Namor", year: 2015, w: 618, h: 954 },
  { file: "granov-doom.jpg", title: "Doctor Doom, Adi Granov", year: 2015, w: 1200, h: 675 },
  { file: "molecule.jpg", title: "Molecule Man", year: 2015, w: 630, h: 419, textless: true },
] as const;

/** Home hero. The vertical cover is phones only. The battle poster is tablet and desktop. */
export const HOME_POSTERS = {
  tall: {
    src: "/sw/sw4-textless.webp",
    w: 666,
    h: 1024,
    alt: "Secret Wars number 4, textless. God Emperor Doom on the throne, with Reed, Sue, Franklin, and Valeria.",
  },
  wide: {
    src: "/sw/sw-battle.jpg",
    w: 638,
    h: 480,
    alt: "Secret Wars. Heroes charge through a blast, with the Secret Wars logo.",
  },
} as const;

export function posterPageHref(page: number): string {
  return page <= 1 ? "/posters" : `/posters?page=${page}`;
}

/** Newest movies first. Same year keeps the later release ahead of the earlier one. */
export function postersNewestFirst<T extends { year: number }>(films: readonly T[]): T[] {
  return films
    .map((film, index) => ({ film, index }))
    .sort((a, b) => b.film.year - a.film.year || b.index - a.index)
    .map((row) => row.film);
}
