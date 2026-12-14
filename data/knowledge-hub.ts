import { articleHref, blogArticles } from "./blog";
import { routes } from "./navigation";

export interface KnowledgeResource {
  title: string;
  description: string;
  category: string;
  href: string;
  label?: string;
}

const fromArticles = (slugs: readonly string[], category: string): KnowledgeResource[] =>
  blogArticles.filter(({ slug }) => slugs.includes(slug)).map((article) => ({
    title: article.title, description: article.description, category, href: articleHref(article.slug),
    label: article.status === "draft" ? "Editorial draft" : undefined,
  }));

const tutorials = ["inspect-a-csv-with-python", "compare-a-model-with-a-baseline"];
const guides = ["plan-a-cloud-deployment", "choosing-metrics-for-dashboards", "designing-reliable-data-pipelines"];

export const knowledgeResources: readonly KnowledgeResource[] = [
  ...fromArticles(blogArticles.map(({ slug }) => slug).filter((slug) => !tutorials.includes(slug) && !guides.includes(slug)), "Blog Articles"),
  ...fromArticles(tutorials, "Tutorials"),
  ...fromArticles(guides, "Technology Guides"),
  { title: "Explore Proposed Training Programs", description: "Browse topics, practical activities, prerequisites, and suggested tools.", category: "Learning Resources", href: routes.training.href, label: "Proposed programs" },
  { title: "Explore Proposed Workshop Topics", description: "Browse possible sessions in AI, Python, visualization, and analytics.", category: "Learning Resources", href: routes.workshops.href, label: "Proposed workshops" },
  { title: "Student Project Ideas", description: "Practice with sample projects across analytics, machine learning, and software.", category: "Project Ideas", href: routes.student.href },
  { title: "Project Portfolio", description: "Explore demonstration projects and proposed implementation approaches.", category: "Project Ideas", href: routes.projects.href, label: "Demonstrations" },
  { title: "Frequently Asked Questions", description: "Find answers about the company, services, learning, and business enquiries.", category: "FAQs", href: routes.faq.href },
  { title: "Training and Internship Questions", description: "Find answers about proposed programs and expressions of interest.", category: "FAQs", href: `${routes.faq.href}#training` },
];
export const knowledgeCategories = ["Blog Articles", "Tutorials", "Technology Guides", "Learning Resources", "Project Ideas", "FAQs"] as const;
