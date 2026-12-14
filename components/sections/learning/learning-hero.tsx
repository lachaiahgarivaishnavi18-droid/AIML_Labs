import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HeroVisual } from "../hero-visual";
import { HomeLink } from "../home-link";

interface LearningAction {
  label: string;
  href: string;
}

export function LearningHero({ label, title, description, parent, actions = [] }: {
  label: string;
  title: string;
  description: string;
  parent?: LearningAction;
  actions?: readonly LearningAction[];
}) {
  return (
    <section className="home-hero learning-hero" aria-labelledby="learning-title">
      <Container className="learning-hero-inner relative">
        <div className="learning-hero-copy">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300">
              <li><Link className="underline-offset-4 hover:underline" href={routes.home.href}>Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              {parent && <>
                <li><Link className="underline-offset-4 hover:underline" href={parent.href}>{parent.label}</Link></li>
                <li aria-hidden="true"><ChevronRight size={14} /></li>
              </>}
              <li aria-current="page" className="text-white">{label}</li>
            </ol>
          </nav>
          <h1 id="learning-title">{title}</h1>
          <p>{description}</p>
          {actions.length > 0 && (
            <div className="home-actions">
              {actions.map(({ href, label: text }, index) => (
                <HomeLink key={href} href={href} variant={index === 0 ? "primary" : "light"}>{text}</HomeLink>
              ))}
            </div>
          )}
        </div>
        <HeroVisual decorative={false}>
          <Image src="/images/learning/technology-studio.webp" alt="Computer learning studio with blue and violet data displays"
            fill preload sizes="(max-width: 1023px) 100vw, 46vw" className="object-cover" />
        </HeroVisual>
      </Container>
    </section>
  );
}
