import "server-only";
import { POSTERS, type PosterFilm } from "@/content";
import type { ArtMap } from "./art";
import {
  DOOM_POSTERS,
  DOOMSDAY_ID,
  POSTER_PAGE_SIZE,
  posterMovieSlug,
  postersNewestFirst,
  SECRET_WARS_ID,
  SECRET_WARS_POSTERS,
  type PosterShot,
} from "./poster-pages";

export { POSTER_PAGE_SIZE, posterPageHref } from "./poster-pages";
export type { PosterShot } from "./poster-pages";

/** Secret Wars comic and fan posters, ahead of the Doomsday one-sheets. */
export function secretWarsPosterShots(): PosterShot[] {
  return SECRET_WARS_POSTERS.map((poster) => ({
    path: poster.file,
    src: `/sw/${poster.file}`,
    w: poster.w,
    h: poster.h,
    textless: "textless" in poster ? poster.textless : false,
    title: poster.title,
    year: poster.year,
  }));
}

/** The Doomsday one-sheets, ahead of the movie posters. Skips a key the art table does not have. */
export function doomPosterShots(art: ArtMap): PosterShot[] {
  return DOOM_POSTERS.flatMap((poster) => {
    const src = art[poster.id]?.src;
    if (!src) return [];
    return [{ path: poster.id, src, w: 768, h: 1024, textless: false, title: poster.title, year: 2026, mark: poster.id }];
  });
}

/** Every poster in one list. The first poster of a movie keeps that movie's id for search. */
export function posterShots(films: readonly PosterFilm[] = POSTERS): PosterShot[] {
  return postersNewestFirst(films).flatMap((film) =>
    film.posters.map((poster, index) => ({
      ...poster,
      title: film.title,
      year: film.year,
      mark: index === 0 ? film.id : undefined,
    })),
  );
}

export type PosterMovie = { slug: string; title: string; shots: PosterShot[] };

/** The posters of each movie, newest movie first. Secret Wars and Doomsday start with their own art. */
export function posterMovies(art: ArtMap): PosterMovie[] {
  const extra: Record<string, PosterShot[]> = { [SECRET_WARS_ID]: secretWarsPosterShots(), [DOOMSDAY_ID]: doomPosterShots(art) };
  return postersNewestFirst(POSTERS).map((film) => ({
    slug: posterMovieSlug(film.id),
    title: film.title,
    shots: [...(extra[film.id] ?? []), ...posterShots([film])],
  }));
}

export function posterPageCount(total = posterShots().length): number {
  return Math.max(1, Math.ceil(total / POSTER_PAGE_SIZE));
}
