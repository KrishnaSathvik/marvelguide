import type { MetadataRoute } from "next";
import { getArtMap } from "@/lib/art";
import { doomPosterShots, posterPageCount, posterPageHref, posterShots } from "@/lib/posters";
import { QUIZ_PAGES } from "@/lib/quiz/bank";
import { GUIDE_STEPS, MCU_GROUPS } from "@/lib/routes";
import { SITE } from "@/lib/seo";

/** Content revision reflected in lastmod. Redirects are not listed. */
const UPDATED = new Date("2026-12-12T01:55:00.000Z");

/**
 * Every indexable page.
 * Left out on purpose: /guide, /mcu, and /mcu/[group] (they redirect),
 * /guide/theories (308 to /guide/doom), /ask, /api, and /ingest.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posters = doomPosterShots(await getArtMap()).length + posterShots().length;
  const paths = [
    "/",
    ...GUIDE_STEPS.map((s) => `/guide/${s.slug}`),
    ...MCU_GROUPS.flatMap((g) => g.chapters.map((c) => `/mcu/${g.slug}/${c.slug}`)),
    ...Array.from({ length: posterPageCount(posters) }, (_, i) => posterPageHref(i + 1)),
    "/news",
    "/quizzes",
    ...QUIZ_PAGES.filter((page) => page.kind !== "review").map((page) => `/quizzes/${page.slug}`),
    "/doomsday/quiz",
    "/doomsday/predictions",
    "/faq",
    "/links",
  ];
  return paths.map((p) => ({
    url: `${SITE.url}${p === "/" ? "" : p}`,
    lastModified: UPDATED,
  }));
}
