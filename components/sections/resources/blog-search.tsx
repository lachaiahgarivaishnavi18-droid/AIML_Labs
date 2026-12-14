import { Search } from "lucide-react";

export function BlogSearch({ query, onChange, label }: { query: string; onChange: (value: string) => void; label: string }) {
  return (
    <div>
      <label htmlFor="resource-search" className="project-control-label">{label}</label>
      <div className="project-search-field">
        <Search size={18} aria-hidden="true" />
        <input id="resource-search" type="search" value={query} placeholder="Search by keyword" aria-controls="resource-results"
          onChange={(event) => onChange(event.target.value)} />
      </div>
    </div>
  );
}
