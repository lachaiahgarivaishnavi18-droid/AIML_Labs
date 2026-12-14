import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { StructuredData } from "@/components/seo/structured-data";
import { siteUrl } from "@/lib/seo";
import { articleDate, articleHref, blogArticles, type BlogArticle } from "@/data/blog";
import { routes } from "@/data/navigation";
import { formatHomeDate } from "@/lib/home-date";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";
import { ArticleShare } from "./article-share";
import { BlogCard } from "./blog-card";
import { TableOfContents } from "./table-of-contents";

export function ArticleDetail({ article }: { article: BlogArticle }) {
  const related = blogArticles.filter(({ slug }) => slug !== article.slug);
  const sorted = [...related].sort((left, right) => Number(right.category === article.category) - Number(left.category === article.category));
  const date = articleDate(article);

  return (
    <>
      {article.status==="published" && <StructuredData data={{
        "@context":"https://schema.org","@type":"Article",headline:article.title,description:article.description,
        url:siteUrl(articleHref(article.slug)),image:siteUrl(article.image.src),datePublished:article.publishedOn,
        ...(article.author ? {author:{"@type":"Person",name:article.author}} : {}),
        publisher:{"@id":siteUrl("/#organization")},
      }}/>}
      <article className="article-detail">
        <Container>
          <nav aria-label="Breadcrumb" className="article-breadcrumb">
            <Link href={routes.home.href}>Home</Link> / <Link href={routes.blog.href}>Blog &amp; Insights</Link> / <span aria-current="page">{article.title}</span>
          </nav>
          <header className="article-heading">
            {article.status === "draft" && <span className="project-label">Editorial draft</span>}
            <p>{article.category} · {article.status === "draft" ? "Drafted " : "Published "}<time dateTime={date}>{formatHomeDate(date)}</time></p>
            <h1>{article.title}</h1>
            {article.status === "published" && article.author && <p>By {article.author}</p>}
            <p className="article-intro">{article.description}</p>
          </header>
          <div className="article-image">
            <Image src={article.image.src} alt={article.image.alt} fill preload sizes="(min-width: 1280px) 1150px, 100vw" className="object-cover" />
          </div>
          <div className="article-layout">
            <TableOfContents sections={article.sections} />
            <div className="article-copy">
              {article.sections.map(({ id, title, body }) => (
                <section key={id} id={id} aria-labelledby={`${id}-heading`}>
                  <h2 id={`${id}-heading`}>{title}</h2>
                  {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </section>
              ))}
              <ArticleShare title={article.title} url={siteUrl(articleHref(article.slug))} />
            </div>
          </div>
        </Container>
      </article>
      <section className="home-section bg-mist" aria-labelledby="related-articles-title">
        <Container>
          <SectionHeading id="related-articles-title" title="Related Articles" />
          <ul className="home-card-grid">{sorted.slice(0, 3).map((item) => <li key={item.slug}><BlogCard article={item} /></li>)}</ul>
        </Container>
      </section>
      <section className="home-cta" aria-labelledby="article-contact">
        <Container>
          <h2 id="article-contact">Discuss Your Technology Requirements</h2>
          <div className="home-actions"><HomeLink href={routes.contact.href} variant="primary">Contact Us</HomeLink></div>
        </Container>
      </section>
    </>
  );
}
