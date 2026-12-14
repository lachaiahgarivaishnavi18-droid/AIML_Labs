import type { ContentKind, PublicEntry } from "@/data/admin";
import { blogArticles } from "@/data/blog";
import { industries } from "@/data/industries";
import { internshipDomains } from "@/data/internships";
import { publishedJobs } from "@/data/jobs";
import { portfolioProjects, projectImage } from "@/data/projects";
import { trainingPrograms } from "@/data/training";

export function sourceEntries(kind: ContentKind): PublicEntry[] {
  const item = (slug: string, title: string, summary: string, body: string, category = "", image?: string, imageAlt = "") =>
    ({ slug,title,summary,body,category,image,imageAlt,seoTitle:"",seoDescription:"" });
  switch(kind) {
    case "projects": return portfolioProjects.map((p) => item(p.slug,p.title,p.description,
      `${p.label}\n\nBusiness Problem\n${p.problem}\n\nProposed Solution\n${p.solution}\n\nArchitecture\n${p.architecture}\n\nWorkflow\n${p.workflow.join("\n")}\n\nTechnology\n${p.technologies.join(", ")}\n\nKey Learnings\n${p.learnings}`,p.categories[0],projectImage(p.slug),p.alt));
    case "blog": return blogArticles.map((p) => item(p.slug,p.title,p.description,
      p.sections.map((s) => [s.title,...s.body].join("\n")).join("\n\n"),p.category,p.image.src,p.image.alt));
    case "industries": return industries.map((p) => item(p.slug,p.name,p.overview,[...p.challenges,p.applications.ml,p.applications.analytics,p.applications.automation,p.value].join("\n\n"),"",p.image.src,p.image.alt));
    case "training": return trainingPrograms.map((p) => item(p.slug,p.title,p.description,
      ["Proposed Program",p.audience,p.prerequisites,...p.topics,...p.objectives,p.activity,p.tools.join(", ")].join("\n\n")));
    case "internships": return internshipDomains.map((p) => item(p.title.toLowerCase().replace(/[^a-z0-9]+/g,"-"),p.title,p.focus,
      ["Proposed Domain",p.project,p.skills.join(", ")].join("\n\n")));
    case "careers": return publishedJobs.map((p) => item(p.slug,p.title,p.description,
      [p.experience,p.location,p.employmentType,p.skills.join(", ")].filter(Boolean).join("\n\n"),p.department));
    case "services": return [];
  }
}
