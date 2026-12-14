import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedDetail, managedEntry, managedMetadata } from "@/components/sections/managed-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/sections/resources/article-detail";
import { blogArticles } from "@/data/blog";

export const dynamic = "force-dynamic";

async function getArticle(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const entry=await managedEntry("blog",params);
  if (entry) return pageMetadata(`/blog/${(await params).slug}`, managedMetadata(entry));
  const article = await getArticle(params);
  return pageMetadata(`/blog/${(await params).slug}`, {
    title: article.title,
    description: article.description,
    robots: article.status === "draft" ? { index: false, follow: true } : undefined,
  });
}

export default async function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const entry=await managedEntry("blog",params);
  if (entry) return <><Breadcrumbs path={`/blog/${(await params).slug}`} label={entry.title}/>{<ManagedDetail kind="blog" entry={entry}/>}</>;
  const article = await getArticle(params);
  return <><Breadcrumbs path={`/blog/${(await params).slug}`} label={article.title} schemaOnly/>{<ArticleDetail article={article} />}</>;
}
