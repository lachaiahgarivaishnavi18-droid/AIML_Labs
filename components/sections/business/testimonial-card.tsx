import Image from "next/image";
import { Quote } from "lucide-react";
import type { ApprovedTestimonial } from "@/data/business";

export function TestimonialCard({ testimonial }: { testimonial: ApprovedTestimonial }) {
  const { name, organization, designation, quote, approvedImage } = testimonial;
  return (
    <figure className="surface-card business-testimonial">
      <span className="home-icon"><Quote aria-hidden="true" /></span>
      <blockquote>{quote}</blockquote>
      <figcaption>
        {approvedImage && <div className="business-testimonial-image">
          <Image src={approvedImage.src} alt={approvedImage.alt} fill sizes="48px" className="object-contain" />
        </div>}
        <div><strong>{name}</strong><span>{[designation, organization].filter(Boolean).join(" · ")}</span></div>
      </figcaption>
    </figure>
  );
}
