import { Card } from "@/components/ui/card";
import type { AboutFeature } from "@/data/about";

export function CompanyHighlight({ feature }: { feature: AboutFeature }) {
  const Icon = feature.icon;
  return (
    <Card className="home-card home-hover h-full">
      <span className="home-icon"><Icon aria-hidden="true" /></span>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </Card>
  );
}
