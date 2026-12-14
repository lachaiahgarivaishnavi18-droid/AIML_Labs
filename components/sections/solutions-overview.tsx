import { Activity, BarChart3, Blocks, Database, Workflow } from "lucide-react";
import { solutionTopics } from "@/data/primary-navigation";
import { HomeMotionCard } from "./home-motion";
import { Container } from "@/components/ui/container";
import { HomeLink } from "./home-link";
import { SectionHeading } from "./section-heading";

const icons=[Activity,BarChart3,Workflow,Database,Blocks] as const;

export function SolutionsOverview() {
  return <section id="solutions" className="home-section" aria-labelledby="solutions-title">
    <Container>
      <SectionHeading id="solutions-title" title="Our Solutions"/>
      <ul className="home-card-grid">
        {solutionTopics.map(({id,title,description,href},index)=>{
          const Icon=icons[index];
          return <li id={id} key={id}><HomeMotionCard>
            <span className="home-icon"><Icon aria-hidden="true"/></span>
            <h3>{title}</h3><p>{description}</p>
            <HomeLink href={href}>Explore <span className="sr-only">{title}</span></HomeLink>
          </HomeMotionCard></li>;
        })}
      </ul>
    </Container>
  </section>;
}

