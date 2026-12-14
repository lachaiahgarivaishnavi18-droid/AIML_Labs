import { Container } from "@/components/ui/container";
import { articles } from "@/data/homepage";
import { formatHomeDate } from "@/lib/home-date";
import { FeatureCard } from "./feature-card";
import { SectionHeading } from "./section-heading";

export function BlogInsights() {
  return (
    <section className="home-section bg-mist" aria-labelledby="insights-title">
      <Container>
        <SectionHeading id="insights-title" title="Blog & Insights" />
        <div className="home-card-grid">
          {articles.map(({ draftDate, ...article }) => (
            <FeatureCard key={article.title} {...article} label="Editorial draft" action="Read More"
              date={{ value: draftDate, label: formatHomeDate(draftDate) }} />
          ))}
        </div>
      </Container>
    </section>
  );
}
