import type { PortfolioProject } from "./projects";
import { portfolioProjects } from "./projects";
import { routes } from "./navigation";

export const caseStudies: readonly PortfolioProject[] = portfolioProjects;
export const caseStudyHref = (slug: string) => `${routes.studies.href}/${slug}`;
