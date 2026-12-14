import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/sections/projects/project-case-study";
import { ProjectCTA } from "@/components/sections/projects/project-cta";
import { ProjectOverview } from "@/components/sections/projects/project-overview";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { Container } from "@/components/ui/container";
import { HomeLink } from "@/components/sections/home-link";
import { caseStudies } from "@/data/case-studies";
import { routes } from "@/data/navigation";
import { projectHref } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function getStudy(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return study;
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const study = await getStudy(params);
  return pageMetadata(`/case-studies/${(await params).slug}`, { title: `${study.title} Case Study`, description: `Illustrative case study. ${study.description}` });
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const study = await getStudy(params);
  return (
    <><Breadcrumbs path={`/case-studies/${(await params).slug}`} label={study.title} schemaOnly/>{<>
      <ResourceHero tag="Illustrative Case Study" title={study.title} description={study.description}
        action={{ href: routes.studies.href, label: "Browse Case Studies" }} />
      <ProjectOverview project={study} />
      <ProjectCaseStudy project={study} learningsTitle="Key Learnings" />
      <Container className="flex flex-wrap gap-x-5 py-6">
        <HomeLink href={projectHref(study.slug)}>View Project Concept</HomeLink>
        <HomeLink href={routes.services.href}>Explore Services</HomeLink>
      </Container>
      <ProjectCTA />
    </>}</>
  );
}
