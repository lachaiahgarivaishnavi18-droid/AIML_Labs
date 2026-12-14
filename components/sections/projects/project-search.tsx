import { Search } from "lucide-react";

export function ProjectSearch({ query, setQuery }: {
  query: string;
  setQuery: (query: string) => void;
}) {
  return (
    <div>
      <label htmlFor="project-search" className="project-control-label">Search projects</label>
      <div className="project-search-field">
        <Search size={18} aria-hidden="true" />
        <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title or technology" aria-controls="project-results" />
      </div>
    </div>
  );
}
