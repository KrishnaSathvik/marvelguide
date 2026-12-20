/**
 * Knowledge source #1 (AGENTS.md §8): this site's own curated content.
 * Retrieval lives in retrieve.ts so tests can run it without the server boundary.
 */
import "server-only";

export { formatDocs, isNewsQuestion, newsDocs, pageDocs, searchSite, type SiteDoc } from "./retrieve";
