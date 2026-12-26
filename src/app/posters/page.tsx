import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { PosterGallery, PosterPager } from "@/components/PosterGallery";
import { PosterPicker } from "@/components/PosterPicker";
import { SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import {
  doomPosterShots,
  POSTER_PAGE_SIZE,
  posterMovies,
  posterPageCount,
  posterPageHref,
  posterShots,
  secretWarsPosterShots,
  type PosterMovie,
} from "@/lib/posters";
import { getArtMap } from "@/lib/art";
import { pageMeta } from "@/lib/seo";
import type { PosterShot } from "@/lib/poster-pages";

const movieShots = posterShots();
const secretWarsShots = secretWarsPosterShots();

type Query = { page?: string | string[]; movie?: string | string[] };
type Props = { searchParams: Promise<Query> };
type Wall = { all: readonly PosterShot[]; movies: readonly PosterMovie[] };

async function getWall(): Promise<Wall> {
  const art = await getArtMap();
  return { all: [...secretWarsShots, ...doomPosterShots(art), ...movieShots], movies: posterMovies(art) };
}

const first = (raw: string | string[] | undefined) => (Array.isArray(raw) ? raw[0] : raw);

/** What the address asks for. Anything it gets wrong falls back to the nearest page that exists. */
function pick(query: Query, { all, movies }: Wall) {
  const slug = first(query.movie);
  const movie = movies.find((m) => m.slug === slug);
  const shots = movie?.shots ?? all;
  const pages = posterPageCount(shots.length);
  const raw = first(query.page);
  const page = Math.min(raw && /^[1-9]\d*$/.test(raw) ? Number(raw) : 1, pages);
  const canonical = movie?.slug === slug && (raw === undefined ? page === 1 : raw === String(page) && page !== 1);
  return { movie, shots, page, pages, canonical };
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { movie, shots, page } = pick(await searchParams, await getWall());
  const path = posterPageHref(page, movie?.slug);
  const nth = page > 1 ? `, Page ${page}` : "";
  if (movie) {
    return {
      ...pageMeta({ title: `${movie.title} Posters${nth}`, description: `${shots.length} ${movie.title} posters in full size.`, path }),
      // The same pictures as /posters, so only that page is for search engines.
      robots: { index: false, follow: true },
    };
  }
  return pageMeta({
    title: page > 1 ? `Marvel Movie Posters${nth}` : "Marvel Movie Posters: Doomsday, Secret Wars and Every MCU Film",
    description: `${shots.length} Marvel posters in full size: Secret Wars art, every Avengers: Doomsday poster, and all the MCU movies.`,
    path,
  });
}

function PosterBlock({ query, wall }: { query: Query; wall: Wall }) {
  const { movie, shots, page, pages, canonical } = pick(query, wall);
  if (!canonical) redirect(posterPageHref(page, movie?.slug));
  const start = (page - 1) * POSTER_PAGE_SIZE;
  const visible = shots.slice(start, start + POSTER_PAGE_SIZE);
  return (
    <>
      <div className="poster-tools">
        <PosterPicker movies={wall.movies.map(({ slug, title }) => ({ slug, title }))} movie={movie?.slug} />
        <p className="note" role="status">
          {pages > 1 ? `${start + 1} to ${start + visible.length} of ${shots.length}` : `${shots.length} posters`}
        </p>
      </div>
      <PosterGallery key={`${movie?.slug}-${page}`} shots={visible} />
      {pages > 1 && <PosterPager page={page} pages={pages} movie={movie?.slug} />}
    </>
  );
}

async function PosterRequest({ searchParams, wall }: Props & { wall: Wall }) {
  return <PosterBlock query={await searchParams} wall={wall} />;
}

export default async function PostersPage({ searchParams }: Props) {
  const wall = await getWall();
  return (
    <main>
      <section className="poster-page">
        <div className="wrap">
          <Reveal />
          <SectionHead title="Marvel" accent="posters" lede="Tap any poster to see it full size or save it." />
          <Suspense fallback={<PosterBlock query={{}} wall={wall} />}>
            <PosterRequest searchParams={searchParams} wall={wall} />
          </Suspense>
          <p className="note">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </div>
      </section>
    </main>
  );
}
