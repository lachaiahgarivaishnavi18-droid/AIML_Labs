export function ProjectTags({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="project-tags" aria-label={label}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
