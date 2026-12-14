import { blogArticles, blogCategories } from "@/data/blog";
import { BlogCard } from "./blog-card";
import { ResourceExplorer } from "./resource-explorer";

export function BlogGrid({articles=blogArticles}: {articles?:typeof blogArticles}) {
  const latest = [...articles].sort((left, right) => {
    const date = (article: typeof left) => article.status === "published" ? article.publishedOn : article.draftDate;
    return date(right).localeCompare(date(left));
  });
  return (
    <ResourceExplorer label="articles" categories={blogCategories} items={latest.map((article) => ({
      id: article.slug, category: article.category, searchText: `${article.title} ${article.description} ${article.category}`,
      card: <BlogCard article={article} />,
    }))} />
  );
}
