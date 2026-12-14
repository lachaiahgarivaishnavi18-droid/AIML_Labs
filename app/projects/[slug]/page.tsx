import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedDetail, managedEntry, managedMetadata } from "@/components/sections/managed-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/sections/projects/project-case-study";
import { ProjectCTA } from "@/components/sections/projects/project-cta";
import { ProjectDetailHero } from "@/components/sections/projects/project-detail-hero";
import { ProjectOverview } from "@/components/sections/projects/project-overview";
import { ProjectRelated } from "@/components/sections/projects/project-related";
import { portfolioProjects } from "@/data/projects";

export const dynamic = "force-dynamic";

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const entry=await managedEntry("projects",params);
  if (entry) return pageMetadata(`/projects/${(await params).slug}`, managedMetadata(entry));
  const project = await getProject(params);
  return pageMetadata(`/projects/${(await params).slug}`, { title: project.title, description: project.description });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const entry=await managedEntry("projects",params);
  if (entry) return <><Breadcrumbs path={`/projects/${(await params).slug}`} label={entry.title}/>{<ManagedDetail kind="projects" entry={entry}/>}</>;
  const project = await getProject(params);

  return (
    <><Breadcrumbs path={`/projects/${(await params).slug}`} label={project.title} schemaOnly/>{<>
      <ProjectDetailHero project={project} />
      <ProjectOverview project={project} />
      <ProjectCaseStudy project={project} />
      <ProjectRelated project={project} />
      <ProjectCTA />
    </>}</>
  );
}
