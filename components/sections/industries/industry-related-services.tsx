import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { relatedIndustryServices, type Industry } from "@/data/industries";
import { routes } from "@/data/navigation";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";

export function IndustryRelatedServices({ industry }: { industry?: Industry }) {
  const services = industry ? industry.services.map((id) => relatedIndustryServices[id]) : Object.values(relatedIndustryServices);

  return (
    <section className="home-section bg-white" aria-labelledby="industry-related">
      <Container>
        <SectionHeading id="industry-related" title="Related Services" />
        <ul className={industry ? "grid gap-5 sm:grid-cols-2 lg:gap-6" : "home-card-grid"}>
          {services.map(({ icon: Icon, title, href, description }) => (
            <li key={title}>
              <Card className="home-card home-hover h-full">
                <span className="home-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3><p>{description}</p>
                <HomeLink href={href}>Explore {title}</HomeLink>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-6"><HomeLink href={routes.services.href} variant="secondary">View All Services</HomeLink></div>
      </Container>
    </section>
  );
}
