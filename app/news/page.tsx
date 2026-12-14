import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { HomeLink } from "@/components/sections/home-link";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { newsUpdates } from "@/data/news";
import { routes } from "@/data/navigation";
import { formatHomeDate } from "@/lib/home-date";

const description = "Company announcements and updates from AIML Labs will appear here once approved for publication.";
export const metadata: Metadata = pageMetadata("/news", { title: "News & Updates", description });

export default function NewsPage() {
  const updates = [...newsUpdates].sort((left, right) => right.publishedOn.localeCompare(left.publishedOn));
  return (
    <>
      <Breadcrumbs path="/news" schemaOnly/>
      <ResourceHero title="News & Updates" description={description} />
      <section className="home-section bg-white" aria-labelledby="latest-updates">
        <Container>
          <SectionHeading id="latest-updates" title="Latest Updates" />
          {updates.length ? (
            <ul className="home-card-grid">
              {updates.map(({ title, summary, publishedOn, href }) => (
                <li key={`${publishedOn}-${title}`} className="surface-card home-card">
                  <time dateTime={publishedOn}>{formatHomeDate(publishedOn)}</time>
                  <h3>{title}</h3><p>{summary}</p>
                  {href && <HomeLink href={href}>Read Update</HomeLink>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="surface-card home-card">
              <h3>No company updates have been published yet</h3>
              <p>Explore the Knowledge Hub for learning resources and project ideas.</p>
              <HomeLink href={routes.knowledge.href}>Visit the Knowledge Hub</HomeLink>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
