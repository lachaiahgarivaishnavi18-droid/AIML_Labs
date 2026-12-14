import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HeroVisual } from "../hero-visual";
import { HomeLink } from "../home-link";

export function ContactHero({ label, title, description, action }: {
  label: string;
  title: string;
  description: string;
  action: { href: string; label: string };
}) {
  return (
    <section className="home-hero enquiry-hero" aria-labelledby="enquiry-page-title">
      <Container className="relative">
        <div className="enquiry-hero-copy">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300">
              <li><Link className="underline-offset-4 hover:underline" href={routes.home.href}>Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li aria-current="page" className="text-white">{label}</li>
            </ol>
          </nav>
          <h1 id="enquiry-page-title">{title}</h1>
          <p>{description}</p>
          <div className="mt-6"><HomeLink href={action.href} variant="primary">{action.label}</HomeLink></div>
        </div>
        <HeroVisual>
          <Image src="/images/home/hero.webp" alt="" fill preload sizes="(max-width: 767px) 75vw, 50vw" className="object-cover" />
        </HeroVisual>
      </Container>
    </section>
  );
}
