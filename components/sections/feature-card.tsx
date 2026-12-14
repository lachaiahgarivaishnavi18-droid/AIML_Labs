import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CardImage } from "./card-image";

export function FeatureCard({ image, label, title, description, details, action, date }: {
  image: string;
  label: string;
  title: string;
  description: string;
  details: string;
  action: string;
  date?: { value: string; label: string };
}) {
  return (
    <Card className="home-media-card home-hover h-full">
      <article className="flex h-full flex-col">
        <CardImage image={image} />
        <div className="home-media-copy flex flex-1 flex-col">
          <p className="feature-label">{label}</p>
          <h3>{title}</h3>
          <p>{description}</p>
          {date && <p className="draft-date">Drafted <time dateTime={date.value}>{date.label}</time></p>}
          <details className="feature-details">
            <summary className="home-text-link">{action}<span className="sr-only"> about {title}</span><ChevronDown size={16} aria-hidden="true" /></summary>
            <p>{details}</p>
          </details>
        </div>
      </article>
    </Card>
  );
}
