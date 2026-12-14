import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedListing } from "@/components/sections/managed-content";
import { publicContent } from "@/lib/admin/content";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BlogCard } from "@/components/sections/resources/blog-card";
import { BlogGrid } from "@/components/sections/resources/blog-grid";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { blogArticles, featuredArticle } from "@/data/blog";

const description = "Browse editorial drafts on artificial intelligence, machine learning, data, Python, cloud computing, and technology trends.";
export const metadata: Metadata = pageMetadata("/blog", { title: "Blog & Insights", description });

export const dynamic = "force-dynamic";
export default async function BlogPage() {
  const {entries,excluded}=await publicContent("blog");
  const visible=blogArticles.filter(entry=>!excluded.has(entry.slug));
  const featured=excluded.has(featuredArticle.slug) ? visible[0] : featuredArticle;
  return (
    <>
      <Breadcrumbs path="/blog" schemaOnly/>
      <ResourceHero tag="Blog & Insights" title="Insights, Ideas & Innovation" description={description}
        action={{ href: "#latest-articles", label: "Browse Articles" }} />
      {featured && <section className="home-section bg-white" aria-labelledby="featured-article">
        <Container>
          <SectionHeading id="featured-article" title="Featured Article" />
          <BlogCard article={featured} featured />
        </Container>
      </section>}
      <ManagedListing kind="blog" entries={entries} title="Published Articles"/>
      <section id="latest-articles" className="home-section bg-mist" aria-labelledby="latest-articles-title">
        <Container>
          <SectionHeading id="latest-articles-title" title="Latest Articles" description="Editorial drafts are marked with their draft dates." />
          <BlogGrid articles={visible} />
        </Container>
      </section>
    </>
  );
}
