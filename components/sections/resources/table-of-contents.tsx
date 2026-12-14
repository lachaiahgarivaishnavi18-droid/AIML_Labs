import Link from "next/link";
import type { ArticleSection } from "@/data/blog";

export function TableOfContents({ sections }: { sections: readonly Pick<ArticleSection, "id" | "title">[] }) {
  return (
    <nav className="surface-card article-toc" aria-label="Table of contents">
      <h2>In This Article</h2>
      <ol>{sections.map(({ id, title }) => <li key={id}><Link href={`#${id}`}>{title}</Link></li>)}</ol>
    </nav>
  );
}
