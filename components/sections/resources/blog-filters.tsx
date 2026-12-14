export function BlogFilters({ categories, active, onChange }: {
  categories: readonly string[]; active: string | null; onChange: (category: string | null) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="project-control-label">Filter by category</legend>
      <div className="project-filter-list">
        <button type="button" aria-pressed={active === null} aria-controls="resource-results" onClick={() => onChange(null)}>All</button>
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category} aria-controls="resource-results"
            onClick={() => onChange(category)}>{category}</button>
        ))}
      </div>
    </fieldset>
  );
}
