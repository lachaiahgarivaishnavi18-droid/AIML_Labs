import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";


import { routes } from "@/data/navigation";

const pages = Object.values(routes).filter(({ href }) =>
  href !== routes.home.href &&
  href !== routes.services.href &&
  href !== routes.solutions.href &&
  href !== routes.about.href &&
  href !== routes.industries.href &&
  href !== routes.projects.href &&
  href !== routes.contact.href &&
  href !== routes.quote.href &&
  href !== routes.proposal.href &&
  href !== routes.training.href &&
  href !== routes.internships.href &&
  href !== routes.careers.href &&
  href !== routes.student.href &&
  href !== routes.workshops.href &&
  href !== routes.placement.href &&
  href !== routes.blog.href &&
  href !== routes.studies.href &&
  href !== routes.whitepapers.href &&
  href !== routes.faq.href &&
  href !== routes.knowledge.href &&
  href !== routes.news.href &&
  href !== routes.team.href &&
  href !== routes.leadership.href &&
  href !== routes.culture.href &&
  href !== routes.mission.href &&
  href !== routes.timeline.href &&
  href !== routes.why.href &&
  href !== routes.profile.href &&
  href !== routes.stack.href &&
  href !== routes.ai.href &&
  href !== routes.ml.href &&
  href !== routes.data.href &&
  href !== routes.cloud.href &&
  href !== routes.research.href &&
  href !== routes.partners.href &&
  href !== routes.become.href &&
  href !== routes.testimonials.href &&
  href !== routes.engagement.href &&
  href !== routes.enquiries.href &&
  href !== routes.certifications.href &&
  href !== routes.privacy.href &&
  href !== routes.terms.href &&
  href !== routes.cookies.href &&
  href !== routes.compliance.href &&
  href !== routes.downloads.href,
);

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map(({ href }) => ({ slug: href.slice(1) }));
}

async function getPage(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const route = pages.find(({ href }) => href === `/${slug}`);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const route = await getPage(params);
  return pageMetadata(`/${(await params).slug}`, {title:route.label,description:`Find ${route.label.toLowerCase()} information and ways to contact AIML Labs.`,robots:{index:false,follow:true}});
}

export default async function PlaceholderPage({ params }: PageProps<"/[slug]">) {
  const route = await getPage(params);

  return (
    <><Breadcrumbs path={route.href} label={route.label}/>{<Container className="py-12 sm:py-20">
      <Card className="mx-auto max-w-3xl sm:p-10">
        <h1 className="text-3xl font-semibold sm:text-5xl">{route.label}</h1>
        <p className="mt-4 text-muted">This page is being prepared.</p>
      </Card>
    </Container>}</>
  );
}
