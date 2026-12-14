import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HeroVisual } from "../hero-visual";
import { HomeLink } from "../home-link";

export function CompanyHero({ title, label, description, action, parent = routes.about }: {
  title: string; label: string; description: string; action?: { href: string; label: string };
  parent?: { href: string; label: string } | null;
}) {
  return (
    <section className="home-hero company-hero" aria-labelledby="company-page-title">
      <Container className="relative">
        <div className="company-hero-copy">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300">
              <li><Link href={routes.home.href} className="rounded-sm underline-offset-4 hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              {parent && <>
                <li><Link href={parent.href} className="rounded-sm underline-offset-4 hover:text-white hover:underline">{parent.label}</Link></li>
                <li aria-hidden="true"><ChevronRight size={14} /></li>
              </>}
              <li aria-current="page" className="text-white">{label}</li>
            </ol>
          </nav>
          <h1 id="company-page-title">{title}</h1>
          <p>{description}</p>
          {action && <div className="mt-6"><HomeLink href={action.href} variant="primary">{action.label}</HomeLink></div>}
        </div>
        <HeroVisual>
          <Image src="/images/home/hero.webp" alt="" fill preload sizes="(max-width: 767px) 75vw, 52vw" className="object-cover" />
        </HeroVisual>
      </Container>
    </section>
  );
}
