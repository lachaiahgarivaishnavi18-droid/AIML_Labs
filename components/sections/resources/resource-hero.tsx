import Link from "next/link";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HomeLink } from "../home-link";

export function ResourceHero({ title, description, tag, action }: {
  title: string; description: string; tag?: string; action?: { label: string; href: string };
}) {
  return (
    <section className="home-hero resource-hero" aria-labelledby="resource-title">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
          <Link href={routes.home.href} className="rounded-sm underline-offset-4 hover:underline">Home</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">{tag ?? title}</span>
        </nav>
        <h1 id="resource-title">{title}</h1>
        <p>{description}</p>
        {action && <div className="mt-6"><HomeLink href={action.href} variant="primary">{action.label}</HomeLink></div>}
      </Container>
    </section>
  );
}
