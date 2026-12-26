"use client";

import { openSearch } from "@/lib/search-events";
import { Icon } from "./Icon";

/** The search box on the home page. It opens the site search. */
export function HeroSearch() {
  return (
    <button type="button" className="hsearch" onClick={openSearch}>
      <Icon name="search" />
      <span>Search a hero, movie or question</span>
    </button>
  );
}
