import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { HomeLink } from "../home-link";

export function LearningCard({ status, title, description, children, action }: {
  status?: string;
  title: string;
  description: string;
  children?: ReactNode;
  action?: { href: string; label: string };
}) {
  return (
    <Card className="home-card home-hover learning-card h-full">
      {status && <span className="project-label">{status}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
      {action && <HomeLink href={action.href}>{action.label}<span className="sr-only"> for {title}</span></HomeLink>}
    </Card>
  );
}

export function LearningList({ items }: { items: readonly string[] }) {
  return <ul className="project-feature-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
