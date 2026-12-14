import { Container } from "@/components/ui/container";
import { approvedTestimonials } from "@/data/business";
import { TestimonialCard } from "./business/testimonial-card";
import { SectionHeading } from "./section-heading";

export function Testimonials() {
  if (approvedTestimonials.length === 0) return null;

  return (
    <section className="home-section bg-mist" aria-labelledby="testimonials-title">
      <Container>
        <SectionHeading id="testimonials-title" title="Client Testimonials" />
        <ul className="home-card-grid">
          {approvedTestimonials.map((testimonial) => (
            <li key={`${testimonial.name}-${testimonial.quote}`}><TestimonialCard testimonial={testimonial} /></li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
