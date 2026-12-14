import { FlaskConical, Microscope } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { HomeLink } from "@/components/sections/home-link";
import { MainCards, MainSection } from "@/components/sections/main-section";
import { TechnologyGrid } from "@/components/sections/technology/technology-grid";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { stackGroups, technologySource } from "@/data/technology-stack";
import { pageMetadata } from "@/lib/seo";

const description="Explore the published AIML Labs technology stack and reference examples across programming, data, AI, web development, analytics, and cloud.";
export const metadata=pageMetadata(routes.stack.href,{title:"Technology Stack",description});

export default function TechnologyStackPage() {
  return <div className="corporate-main">
    <Breadcrumbs path={routes.stack.href} schemaOnly/>
    <CompanyHero label="Technology Stack" title="Technology That Powers Intelligent Solutions" description={description}
      parent={null} action={{href:"#technology-categories",label:"Explore Technologies"}}/>
    <div id="technology-categories" className="pt-12">
      <Container><HomeLink href={technologySource}>View the Published AIML Labs Stack</HomeLink></Container>
      <TechnologyGrid groups={stackGroups}/>
    </div>
    <MainSection id="technology-research" title="Research & Innovation" description="Explore how a technical idea can be evaluated before selecting a tool or platform.">
      <MainCards items={[
        {title:"Research Themes",description:"Review the company’s published areas of research and the questions they address.",href:routes.research.href,icon:Microscope},
        {title:"Demonstration Projects",description:"See how sample architectures apply technical concepts to defined workflows.",href:routes.projects.href,icon:FlaskConical},
      ]}/>
    </MainSection>
  </div>;
}

