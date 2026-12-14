import Image from "next/image";
import { Container } from "@/components/ui/container";
import { cultureContent } from "@/data/company-content";
import { SectionHeading } from "../section-heading";
import { CompanyHighlight } from "./company-highlight";

export function CultureSection() {
  const draft = cultureContent.status === "draft";
  return (
    <section className="home-section bg-white" aria-labelledby="culture-principles">
      <Container>
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div>
            {draft && <span className="project-label">Draft for Management Approval</span>}
            <div className="mt-4"><SectionHeading id="culture-principles" title={draft ? "Culture Aspirations" : "Our Culture"}
              description={draft ? "These proposed principles describe how AIML Labs could support learning and collaboration." : undefined} /></div>
          </div>
          <figure>
            <div className="relative aspect-[16/9] overflow-hidden rounded-card bg-mist shadow-card">
              <Image src="/images/about/engineering-studio.webp" alt="Illustration of a shared workspace with laptops and a data visualization display"
                fill loading="eager" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-right text-xs text-muted">Illustrative workspace</figcaption>
          </figure>
        </div>
        <ul className="home-card-grid mt-8">{cultureContent.principles.map((feature) => (
          <li key={feature.title}><CompanyHighlight feature={feature} /></li>
        ))}</ul>
      </Container>
    </section>
  );
}
