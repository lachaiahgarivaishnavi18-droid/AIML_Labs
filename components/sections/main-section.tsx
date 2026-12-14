import type { ReactNode } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { HomeMotionCard } from "./home-motion";
import { HomeLink } from "./home-link";
import { SectionHeading } from "./section-heading";

export interface SectionItem {
  title: string;
  description: string;
  href?: string;
  action?: string;
  icon?: LucideIcon;
  label?: string;
}

export function MainSection({id,title,description,children}: {
  id:string; title:string; description?:string; children:ReactNode;
}) {
  return <section id={id} className="home-section" aria-labelledby={`${id}-title`}>
    <Container>
      <SectionHeading id={`${id}-title`} title={title} description={description}/>
      {children}
    </Container>
  </section>;
}

export function MainCards({items,columns=3}: {items:readonly SectionItem[];columns?:3|4}) {
  const layout = items.length < 2 ? "grid" : items.length === 2 ? "grid gap-5 sm:grid-cols-2" : columns === 4 ? "home-four-grid" : "home-card-grid";
  return <ul className={layout}>
    {items.map(({title,description,href,action,label,icon:Icon=ArrowUpRight})=><li key={title}>
      <HomeMotionCard>
        <span className="home-icon"><Icon aria-hidden="true"/></span>
        {label && <p className="project-category">{label}</p>}
        <h3>{title}</h3><p>{description}</p>
        {href && <HomeLink href={href}>{action??"Learn More"}<span className="sr-only"> about {title}</span></HomeLink>}
      </HomeMotionCard>
    </li>)}
  </ul>;
}

export function MainCTA({id,title,description,links}: {
  id:string; title:string; description:string; links:readonly {href:string;label:string}[];
}) {
  return <section id={id} className="home-cta" aria-labelledby={`${id}-title`}>
    <Container>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{description}</p>
      <div className="home-actions">{links.map(({href,label},index)=><HomeLink key={href} href={href}
        variant={index===0?"primary":"light"}>{label}</HomeLink>)}</div>
    </Container>
  </section>;
}

