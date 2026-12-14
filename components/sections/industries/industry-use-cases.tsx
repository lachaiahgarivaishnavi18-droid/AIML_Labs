import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { featuredIndustries, industryHref } from "@/data/industries";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";

export function IndustryUseCases({excluded=new Set<string>()}: {excluded?:Set<string>} = {}) {
  return (
    <section className="home-section bg-mist" aria-labelledby="industry-use-cases">
      <Container>
        <SectionHeading id="industry-use-cases" title="Featured Industry Use Cases" />
        <ul className="home-card-grid">
          {featuredIndustries.filter(entry=>!excluded.has(entry.slug)).map(({ slug, name, icon: Icon, challenges, applications, value }) => (
            <li key={slug}>
              <Card className="home-card home-hover h-full">
                <span className="home-icon"><Icon aria-hidden="true" /></span>
                <p className="industry-tag">Illustrative use case</p>
                <h3>{name}</h3>
                <dl className="industry-example-details">
                  <div><dt>Business challenge</dt><dd>{challenges[0]}</dd></div>
                  <div><dt>Proposed technology</dt><dd>{applications.ml}</dd></div>
                  <div><dt>Expected value</dt><dd>{value}</dd></div>
                </dl>
                <HomeLink href={industryHref(slug)}>Explore Solutions<span className="sr-only"> for {name}</span></HomeLink>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
