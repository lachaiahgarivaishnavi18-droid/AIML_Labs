import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { about } from "@/data/about";
import { routes } from "@/data/navigation";
import { HeroVisual } from "../hero-visual";

export function AboutHero() {
  return (
    <section className="home-hero about-hero" aria-labelledby="about-title">
      <Container className="about-hero-inner relative">
        <div className="about-hero-copy relative z-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300">
              <li><Link href={routes.home.href} className="rounded-sm underline-offset-4 hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li aria-current="page" className="text-white">About Us</li>
            </ol>
          </nav>
          <h1 id="about-title">{about.title}</h1>
          <p>{about.description}</p>
        </div>
        <HeroVisual>
          <Image src="/images/home/hero.webp" alt="" fill sizes="(max-width: 767px) 75vw, 52vw" className="object-cover" />
        </HeroVisual>
      </Container>
    </section>
  );
}
