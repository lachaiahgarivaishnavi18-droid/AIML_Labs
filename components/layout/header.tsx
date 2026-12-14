"use client";

import Link from "next/link";

import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

export function Header() {
  return (
    <header className="site-header premium-header">
      <Container className="header-inner">
        <Link href={routes.home.href} aria-label={`${company.brand} home`} className="brand-link">
          <span className="brand-mark" aria-hidden="true"><span className="brand-monogram" /></span>
          <span className="brand-name">{company.brand.toUpperCase()}</span>
        </Link>
        <DesktopNavigation className="ml-auto min-w-0 max-[1024px]:hidden" />
        <MobileNavigation className="ml-auto shrink-0 min-[1024px]:hidden" />
      </Container>
    </header>
  );
}
