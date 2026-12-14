import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Header } from "@/components/layout/header";
import { HomeFooter } from "@/components/layout/home-footer";
import { company } from "@/data/company";
import { siteOrigin } from "@/lib/seo";
import { SiteAnalytics } from "@/components/layout/site-analytics";
import { PublicChrome } from "@/components/layout/public-chrome";
import "./globals.css";
import "./premium-home.css";
import "./corporate-main.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: company.name, template: `%s | ${company.brand}` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <PublicChrome><Header /></PublicChrome>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <PublicChrome><HomeFooter /></PublicChrome>
        <SiteAnalytics />
      </body>
    </html>
  );
}
