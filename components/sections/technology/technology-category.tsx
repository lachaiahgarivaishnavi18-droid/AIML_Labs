import type { StackGroup } from "@/data/technology-stack";

export function TechnologyCategory({ groups, active, onChange }: {
  groups: readonly StackGroup[];
  active: string | null;
  onChange: (category: string | null) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="project-control-label">Filter by technology category</legend>
      <div className="project-filter-list">
        <button type="button" aria-pressed={active === null} aria-controls="technology-results"
          onClick={() => onChange(null)}>All Technologies</button>
        {groups.map(({ id, title }) => (
          <button key={id} type="button" aria-pressed={id === active} aria-controls="technology-results"
            onClick={() => onChange(id)}>{title}</button>
        ))}
      </div>
    </fieldset>
  );
}
