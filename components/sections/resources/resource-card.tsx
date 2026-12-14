import { BookOpen, FileQuestion, GraduationCap, LayoutGrid, Library, Terminal } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { KnowledgeResource } from "@/data/knowledge-hub";
import { HomeLink } from "../home-link";

const categoryIcons: Record<string, typeof BookOpen> = {
  "Blog Articles": BookOpen, Tutorials: Terminal, "Technology Guides": Library,
  "Learning Resources": GraduationCap, "Project Ideas": LayoutGrid, FAQs: FileQuestion,
};

export function ResourceCard({ resource }: { resource: KnowledgeResource }) {
  const Icon = categoryIcons[resource.category] ?? BookOpen;
  return (
    <Card className="home-card home-hover h-full">
      <span className="home-icon"><Icon aria-hidden="true" /></span>
      <span className="project-category">{resource.category}{resource.label && ` · ${resource.label}`}</span>
      <h3>{resource.title}</h3><p>{resource.description}</p>
      <HomeLink href={resource.href}>Explore<span className="sr-only"> {resource.title}</span></HomeLink>
    </Card>
  );
}
