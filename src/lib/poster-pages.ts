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
  { file: "sw1-ribic.jpg", title: "Secret Wars #1", year: 2015, w: 1232, h: 1900 },
  { file: "sw1-textless.jpg", title: "Secret Wars #1", year: 2015, w: 1200, h: 1845, textless: true },
  { file: "alexross-sw4.jpg", title: "Secret Wars #4", year: 2015, w: 750, h: 1153 },
  { file: "sw9-textless.jpg", title: "Reed and Doom", year: 2015, w: 1200, h: 1845, textless: true },
  { file: "omnibus-alexross.jpg", title: "Secret Wars omnibus", year: 2015, w: 1200, h: 923 },
  { file: "fan-poster2.jpg", title: "Avengers: Secret Wars, fan-made", year: 2024, w: 1243, h: 1900 },
  { file: "fan-poster1.jpg", title: "Avengers: Secret Wars cast, fan-made", year: 2024, w: 1315, h: 1900 },
  { file: "battleworld-map.jpg", title: "Battleworld", year: 2015, w: 1900, h: 915 },
  { file: "doom-beyonder84.jpg", title: "Secret Wars #10", year: 1985, w: 1200, h: 600 },
  { file: "thors-xl.jpg", title: "Thors", year: 2015, w: 900, h: 1412 },
  { file: "panther-gauntlet.jpg", title: "Black Panther and Namor", year: 2015, w: 618, h: 954 },
  { file: "granov-doom.jpg", title: "Doctor Doom, Adi Granov", year: 2015, w: 1200, h: 675 },
  { file: "molecule.jpg", title: "Molecule Man", year: 2015, w: 630, h: 419, textless: true },
] as const;

/** Movie ids that also hold posters from outside POSTERS.json. */
export const SECRET_WARS_ID = "film-avengers-secret-wars";
export const DOOMSDAY_ID = "film-avengers-doomsday";

/** "film-iron-man" becomes "iron-man", the name used in the address. */
export function posterMovieSlug(id: string): string {
  return id.replace(/^(film|poster)-/, "");
}

/** The address of one page of posters: every movie, or only the one picked. */
export function posterPageHref(page: number, movie?: string): string {
  const query = [movie && `movie=${movie}`, page > 1 && `page=${page}`].filter(Boolean).join("&");
  return query ? `/posters?${query}` : "/posters";
}

/** Newest movies first. Same year keeps the later release ahead of the earlier one. */
export function postersNewestFirst<T extends { year: number }>(films: readonly T[]): T[] {
  return films
    .map((film, index) => ({ film, index }))
    .sort((a, b) => b.film.year - a.film.year || b.index - a.index)
    .map((row) => row.film);
}
