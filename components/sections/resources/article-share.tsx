export function ArticleShare({ title, url }: { title: string; url: string }) {
  const encoded = encodeURIComponent(url);
  return (
    <nav className="article-share" aria-label="Share article">
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`} target="_blank" rel="noopener noreferrer">Share on LinkedIn</a>
      <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encoded}`}>Share by Email</a>
    </nav>
  );
}
