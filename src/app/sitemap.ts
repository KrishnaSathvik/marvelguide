import type { MetadataRoute } from "next";
import { QUIZ_PAGES } from "@/lib/quiz/bank";
import { GUIDE_STEPS, MCU_GROUPS } from "@/lib/routes";
import { SITE } from "@/lib/seo";

/** When each part of the site last changed. Move a date forward when that part's words change, not on every deploy. */
const CHANGED = {
  release: "2026-12-26",
  guide: "2026-12-26",
  mcu: "2026-12-26",
  posters: "2026-12-26",
  quiz: "2026-12-26",
} as const;

/**
 * Every page worth finding in search, most important first. Left out on purpose: redirects, the chat,
 * poster pages after the first (they hold only pictures), and quiz pages that change or depend on the visitor.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const quizzes = QUIZ_PAGES.filter((page) => ["pack", "mix", "easy", "hard", "readiness", "daily"].includes(page.kind));
  const groups: [keyof typeof CHANGED, string[]][] = [
    ["release", ["", "/doomsday/explained", "/doomsday/fates", "/secret-wars", "/news", "/guide/doom", "/doomsday/reviews", "/faq"]],
    ["guide", GUIDE_STEPS.filter((s) => s.slug !== "doom").map((s) => `/guide/${s.slug}`)],
    ["quiz", ["/quizzes", "/doomsday/quiz", "/doomsday/predictions", ...quizzes.map((page) => `/quizzes/${page.slug}`)]],
    ["mcu", MCU_GROUPS.flatMap((g) => g.chapters.map((c) => `/mcu/${g.slug}/${c.slug}`))],
    ["posters", ["/posters", "/links", "/privacy"]],
  ];
  return groups.flatMap(([part, paths]) =>
    paths.map((path) => ({ url: `${SITE.url}${path}`, lastModified: new Date(`${CHANGED[part]}T00:00:00.000Z`) })),
  );
}
