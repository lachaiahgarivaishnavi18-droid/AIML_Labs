import Image from "next/image";
import { Container } from "@/components/ui/container";
import { about } from "@/data/about";
import { SectionHeading } from "../section-heading";

export function AboutOverview() {
  return (
    <section className="home-section bg-white" aria-labelledby="about-overview">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="about-overview" title="Who We Are" />
          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {about.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {about.focus.map((focus) => (
              <li key={focus} className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800">{focus}</li>
            ))}
          </ul>
        </div>
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-mist shadow-card">
            <Image src="/images/about/engineering-studio.webp" alt="Illustration of a meeting room with laptops and a data visualization display"
              fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-right text-xs text-muted">Illustrative image</figcaption>
        </figure>
      </Container>
    </section>
  );
}
