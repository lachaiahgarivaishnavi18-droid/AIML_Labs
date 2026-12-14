import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { routes } from "@/data/navigation";

export function ProjectBreadcrumb({ current }: { current?: string }) {
  return (
    <nav className="project-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><Link href={routes.home.href}>Home</Link><ChevronRight size={14} aria-hidden="true" /></li>
        {current ? (
          <>
            <li><Link href={routes.projects.href}>Projects</Link><ChevronRight size={14} aria-hidden="true" /></li>
            <li aria-current="page">{current}</li>
          </>
        ) : <li aria-current="page">Projects</li>}
      </ol>
    </nav>
  );
}
