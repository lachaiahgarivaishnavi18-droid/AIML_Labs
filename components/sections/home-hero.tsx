import Image from "next/image";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { hero } from "@/data/homepage";
import { HomeHeroMotion } from "./home-hero-motion";
import { HomeLink } from "./home-link";

export function HomeHero() {
  return <section className="premium-hero" aria-labelledby="home-title">
    <Container>
      <HomeHeroMotion copy={<>
        <p className="premium-eyebrow">{company.name.toUpperCase()}</p>
        <h1 id="home-title">{hero.titleLines.map((line,index)=><span key={line}>{index>0 && " "}{line}</span>)}</h1>
        <p className="premium-hero-description">{hero.description}</p>
        <div className="home-actions">
          <HomeLink href="#solutions" variant="primary">Discover Our Solutions</HomeLink>
          <HomeLink href="#expertise" variant="light">Explore Our Services</HomeLink>
        </div>
      </>} visual={<Image src="/images/home/ai-infrastructure.webp" fill alt="" preload
        sizes="(min-width: 1280px) 590px, (min-width: 768px) 48vw, 94vw" className="object-contain"/>}/>
    </Container>
  </section>;
}

