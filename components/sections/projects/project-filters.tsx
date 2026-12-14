import { projectCategories, type ProjectFilter } from "@/data/projects";

export function ProjectFilters({ category, setCategory }: {
  category: ProjectFilter;
  setCategory: (category: ProjectFilter) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="project-control-label">Filter by category</legend>
      <div className="project-filter-list">
        {projectCategories.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={category === id}
            aria-controls="project-results" onClick={() => setCategory(id)}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
