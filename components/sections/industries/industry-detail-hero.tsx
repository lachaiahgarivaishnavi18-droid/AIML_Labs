import Image from "next/image";
import { Container } from "@/components/ui/container";
import type { Industry } from "@/data/industries";
import { routes } from "@/data/navigation";
import { HomeLink } from "../home-link";
import { IndustryBreadcrumb } from "./industry-breadcrumb";

export function IndustryDetailHero({ industry }: { industry: Industry }) {
  return (
    <section className="home-hero industry-detail-hero" aria-labelledby="industry-detail-title">
      <Container className="industry-detail-hero-grid">
        <div className="industries-hero-copy">
          <IndustryBreadcrumb current={industry.name} />
          <h1 id="industry-detail-title">{industry.name}</h1>
          <p>{industry.intro}</p>
          <div className="home-actions">
            <HomeLink href={routes.contact.href} variant="primary">Discuss Your Requirements</HomeLink>
          </div>
        </div>
        <div className="industry-detail-image">
          <Image src={industry.image.src} alt={industry.image.alt} fill preload sizes="(max-width: 767px) 100vw, 44vw" className="object-cover" />
        </div>
      </Container>
    </section>
  );
}
