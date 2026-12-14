export const contentSections = {
  projects: "Projects",
  services: "Services",
  blog: "Blog",
  industries: "Industries",
  training: "Training",
  internships: "Internships",
  careers: "Careers",
} as const;

export type ContentKind = keyof typeof contentSections;
export function contentKind(value: string): value is ContentKind {
  return Object.prototype.hasOwnProperty.call(contentSections, value);
}
export const enquiryStatuses = ["New", "In Progress", "Contacted", "Closed"] as const;
export type EnquiryStatus = typeof enquiryStatuses[number];

export interface ContentFields {
  title: string;
  summary: string;
  body: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  imageAlt: string;
}
export interface PublicEntry extends ContentFields {
  slug: string;
  image?: string;
}
