import { Building2, Cpu, GraduationCap, Library, Handshake, ShieldCheck } from "lucide-react";
import { routes, type RouteId } from "@/data/navigation";
import type { NavigationGroup } from "@/types/navigation";
import { NavigationLink } from "./navigation-link";

const categoryIcons = {
  company: Building2,
  technology: Cpu,
  careers: GraduationCap,
  resources: Library,
  business: Handshake,
  corporate: ShieldCheck,
};

export function CategoryLabel({ group }: { group: NavigationGroup<RouteId> }) {
  const Icon = categoryIcons[group.id];
  return (
    <>
      <span className="category-icon"><Icon size={17} aria-hidden="true" /></span>
      <span>{group.label}</span>
    </>
  );
}

export function CategoryLinks({ group, onSelect }: {
  group: NavigationGroup<RouteId>;
  onSelect: () => void;
}) {
  return (
    <ul className="category-links">
      {group.items.map((id) => (
        <li key={id}>
          <NavigationLink route={routes[id]} className="mega-link" described onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}

export function MegaMenuCategory({ group, onSelect }: {
  group: NavigationGroup<RouteId>;
  onSelect: () => void;
}) {
  return (
    <section className="mega-category" aria-labelledby={`mega-heading-${group.id}`}>
      <h2 id={`mega-heading-${group.id}`} className="category-heading"><CategoryLabel group={group} /></h2>
      <CategoryLinks group={group} onSelect={onSelect} />
    </section>
  );
}
