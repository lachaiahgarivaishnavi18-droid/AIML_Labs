import Image from "next/image";
import { Container } from "@/components/ui/container";
import { industryHero } from "@/data/industries";
import { routes } from "@/data/navigation";
import { HeroVisual } from "../hero-visual";
import { HomeLink } from "../home-link";
import { IndustryBreadcrumb } from "./industry-breadcrumb";

export function IndustriesHero() {
  return (
    <section className="home-hero industries-hero" aria-labelledby="industries-page-title">
      <Container className="relative">
        <div className="industries-hero-copy">
          <IndustryBreadcrumb />
          <h1 id="industries-page-title">{industryHero.title}</h1>
          <p>{industryHero.description}</p>
          <div className="home-actions">
            <HomeLink href={routes.services.href} variant="primary">Explore Our Services</HomeLink>
            <HomeLink href={routes.contact.href} variant="light">Discuss Your Requirements</HomeLink>
          </div>
        </div>
        <HeroVisual>
          <Image src="/images/home/hero.webp" alt="" fill preload sizes="(max-width: 767px) 75vw, 56vw" className="object-cover" />
        </HeroVisual>
      </Container>
    </section>
  );
}
