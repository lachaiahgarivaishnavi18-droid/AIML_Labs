import Image from "next/image";
import { Card } from "@/components/ui/card";
import { industryHref, type Industry } from "@/data/industries";
import { HomeLink } from "../home-link";

export function IndustryCard({ industry, featured = false }: { industry: Industry; featured?: boolean }) {
  const { name, slug, image, icon: Icon, intro, challenges, applications, value } = industry;

  return (
    <Card className={`industry-card home-hover h-full ${featured ? "industry-card-featured" : ""}`}>
      <article className="flex h-full flex-col">
        <div className="industry-tile-image">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" className="object-cover" />
        </div>
        <div className="industry-tile-copy">
          <span className="home-icon"><Icon aria-hidden="true" /></span>
          <h3>{name}</h3>
          <p>{intro}</p>
          <dl>
            <div><dt>Common challenge</dt><dd>{challenges[0]}</dd></div>
            <div><dt>Potential application</dt><dd>{applications.ml}</dd></div>
            <div><dt>Potential value</dt><dd>{value}</dd></div>
          </dl>
          <HomeLink href={industryHref(slug)}>
            Explore Solutions<span className="sr-only"> for {name}</span>
          </HomeLink>
        </div>
      </article>
    </Card>
  );
}
