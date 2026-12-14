import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { TestimonialCard } from "@/components/sections/business/testimonial-card";
import { HomeLink } from "@/components/sections/home-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { approvedTestimonials } from "@/data/business";
import { routes } from "@/data/navigation";

const description = "Read client feedback when testimonials are approved for publication.";
export const metadata: Metadata = pageMetadata("/testimonials", { title: "Client Testimonials", description });

export default function TestimonialsPage() {
  return (
    <>
      <Breadcrumbs path="/testimonials" schemaOnly/>
      <CompanyHero label="Client Testimonials" title="Client Testimonials" description={description} parent={null} />
      <section className="home-section bg-white" aria-labelledby="client-feedback">
        <Container>
          <SectionHeading id="client-feedback" title="Client Feedback" />
          {approvedTestimonials.length ? (
            <ul className="home-card-grid">{approvedTestimonials.map((testimonial) => (
              <li key={`${testimonial.name}-${testimonial.quote}`}><TestimonialCard testimonial={testimonial} /></li>
            ))}</ul>
          ) : (
            <Card className="home-card">
              <h3>No client testimonials have been published yet</h3>
              <p>You can explore the portfolio for labeled project demonstrations or contact us to discuss your requirements.</p>
              <div className="flex flex-wrap gap-x-5">
                <HomeLink href={routes.projects.href}>Explore Projects</HomeLink>
                <HomeLink href={routes.contact.href}>Contact Us</HomeLink>
              </div>
            </Card>
          )}
        </Container>
      </section>
    </>
  );
}
