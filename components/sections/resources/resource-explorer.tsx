"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { BlogFilters } from "./blog-filters";
import { BlogSearch } from "./blog-search";

export interface ExplorerItem {
  id: string;
  category: string;
  searchText: string;
  card: ReactNode;
}

export function ResourceExplorer({ items, categories, label, pageSize = 6 }: {
  items: readonly ExplorerItem[];
  categories: readonly string[];
  label: "articles" | "resources";
  pageSize?: number;
}) {
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = items.filter(({ category: itemCategory, searchText }) =>
    (category === null || category === itemCategory) && terms.every((term) => searchText.toLowerCase().includes(term)));
  const shown = Math.min(limit, matches.length);

  function reset() {
    setCategory(null);
    setQuery("");
    setLimit(pageSize);
  }

  return (
    <>
      <div className="project-controls">
        <BlogSearch query={query} label={`Search ${label}`} onChange={(value) => { setQuery(value); setLimit(pageSize); }} />
        <BlogFilters categories={categories} active={category} onChange={(value) => { setCategory(value); setLimit(pageSize); }} />
      </div>
      <div className="project-results-toolbar">
        <p role="status">Showing {shown} of {matches.length} {label}</p>
        {(category !== null || query !== "") && <Button variant="secondary" onClick={reset}>Reset Filters</Button>}
      </div>
      <div id="resource-results">
        {matches.length > 0 ? (
          <ul className="home-card-grid">{matches.slice(0, limit).map(({ id, card }) => <li key={id}>{card}</li>)}</ul>
        ) : <div className="project-empty"><h3>No {label} match your filters</h3><p>Try another keyword or reset the filters.</p></div>}
      </div>
      {shown < matches.length && (
        <div className="mt-6">
          <Button variant="secondary" onClick={(event) => {
            const button = event.currentTarget;
            setLimit(limit + pageSize);
            requestAnimationFrame(() => {
              const cards = document.querySelectorAll<HTMLLIElement>("#resource-results > ul > li");
              if (cards[shown]) {
                cards[shown].setAttribute("tabindex", "-1");
                cards[shown].focus({ preventScroll: false });
              } else if (button.isConnected) button.focus();
            });
          }}>Load More</Button>
        </div>
      )}
    </>
  );
}
