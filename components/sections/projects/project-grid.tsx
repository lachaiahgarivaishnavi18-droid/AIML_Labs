"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { ProjectFilter, ProjectPreview } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { ProjectFilters } from "./project-filters";
import { ProjectSearch } from "./project-search";

export function ProjectGrid({ projects, initialCategory = "all" }: { projects: readonly ProjectPreview[]; initialCategory?: ProjectFilter }) {
  const [category, setCategory] = useState<ProjectFilter>(initialCategory);
  const [query, setQuery] = useState("");
  const controls = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = projects.filter((project) => {
    const searchableText = [project.title, ...project.technologies].join(" ").toLowerCase();
    return (category === "all" || project.categories.includes(category)) &&
      terms.every((term) => searchableText.includes(term));
  });

  function reset() {
    setCategory("all");
    setQuery("");
    controls.current?.querySelector("input")?.focus();
  }

  return (
    <>
      <div ref={controls} className="project-controls">
        <ProjectSearch query={query} setQuery={setQuery} />
        <ProjectFilters category={category} setCategory={setCategory} />
      </div>
      <div className="project-results-toolbar">
        <p role="status">{matches.length} {matches.length === 1 ? "project" : "projects"} found</p>
        {(category !== "all" || query !== "") && (
          <Button variant="secondary" onClick={reset}>Reset Filters</Button>
        )}
      </div>
      <div id="project-results">
        {matches.length > 0 ? (
          <ul className="home-card-grid">
            <AnimatePresence initial={false} mode="popLayout">
              {matches.map((project) => (
                <motion.li key={project.slug} initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.16 }}>
                  <ProjectCard project={project} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="project-empty">
            <h3>No projects match your filters</h3>
            <p>Try another title or technology, or reset the filters to see the full portfolio.</p>
          </div>
        )}
      </div>
    </>
  );
}
