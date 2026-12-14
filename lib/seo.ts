import type { Metadata } from "next";
import { company } from "@/data/company";

const defaultOrigin = new URL(company.existingWebsite).origin;
export const siteOrigin = (() => {
  const configured = process.env.SITE_ORIGIN;
  if (!configured) return defaultOrigin;
  const url = new URL(configured);
  if (url.protocol !== "https:" || url.origin !== configured) {
    throw new Error("SITE_ORIGIN must be an HTTPS origin without a trailing slash.");
  }
  return url.origin;
})();

export const siteUrl = (path: string) => new URL(path, siteOrigin).href;
export const shareImage = "/images/home/hero.webp";

export function pageMetadata(path: string, metadata: Metadata): Metadata {
  const title = typeof metadata.title === "string" ? metadata.title :
    metadata.title && "absolute" in metadata.title ? metadata.title.absolute : company.name;
  const description = metadata.description ?? "";
  const url = siteUrl(path);
  const images = [{ url: siteUrl(shareImage), alt: "Blue and violet abstract neural network" }];
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical: url },
    openGraph: { type: "website", siteName: company.brand, title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

