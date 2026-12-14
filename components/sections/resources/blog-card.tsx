import Image from "next/image";
import { Card } from "@/components/ui/card";
import { articleDate, articleHref, type BlogArticle } from "@/data/blog";
import { formatHomeDate } from "@/lib/home-date";
import { HomeLink } from "../home-link";

export function BlogCard({ article, featured = false }: { article: BlogArticle; featured?: boolean }) {
  const date = articleDate(article);
  return (
    <Card className={featured ? "project-featured" : "project-card home-hover flex h-full flex-col"}>
      <div className={featured ? "project-featured-image" : "project-thumbnail"}>
        <Image src={article.image.src} alt={article.image.alt} fill preload={featured}
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"} className="object-cover" />
      </div>
      <div className={featured ? "project-featured-copy" : "project-card-body"}>
        {article.status === "draft" && <span className="project-label">Editorial draft</span>}
        <p className="project-category">{article.category} · {article.status === "draft" ? "Drafted " : "Published "}<time dateTime={date}>{formatHomeDate(date)}</time></p>
        <h3>{article.title}</h3>
        <p className="text-muted">{article.description}</p>
        <HomeLink href={articleHref(article.slug)} variant={featured ? "primary" : "text"}>
          Read Article<span className="sr-only"> {article.title}</span>
        </HomeLink>
      </div>
    </Card>
  );
}
