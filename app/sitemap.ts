import type { MetadataRoute } from "next";
import { routes } from "@/data/navigation";
import { policyApproval } from "@/data/policy-status";
import { blogArticles } from "@/data/blog";
import { caseStudies } from "@/data/case-studies";
import { sourceEntries } from "@/lib/admin/sources";
import { publicContent } from "@/lib/admin/content";
import { contentSections, type ContentKind } from "@/data/admin";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const excluded = new Set<string>(["/support","/gallery"]);
if (policyApproval.privacy === "draft") excluded.add(routes.privacy.href);
if (policyApproval.terms === "draft") excluded.add(routes.terms.href);
if (policyApproval.cookies === "draft") excluded.add(routes.cookies.href);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = new Set<string>(Object.values(routes).map(route=>route.href).filter(href=>!excluded.has(href)));
  for (const item of caseStudies) paths.add(`/case-studies/${item.slug}`);
  const sections = Object.keys(contentSections) as ContentKind[];
  const published = await Promise.all(sections.map(async kind=>({kind,...await publicContent(kind)})));
  for (const {kind,entries,excluded:overrides} of published) {
    const baseline = kind==="blog" ? blogArticles.filter(article=>article.status==="published") :
      ["projects","training","industries"].includes(kind) ? sourceEntries(kind) : [];
    for (const {slug} of baseline) if(!overrides.has(slug)) paths.add(`/${kind}/${slug}`);
    for (const {slug} of entries) paths.add(`/${kind}/${slug}`);
  }
  return [...paths].map(path=>({url:siteUrl(path)}));
}
