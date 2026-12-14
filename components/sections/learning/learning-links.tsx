import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HomeLink } from "../home-link";

export function LearningLinks() {
  return (
    <nav className="learning-links" aria-label="Related pages">
      <Container className="flex flex-wrap gap-x-5 gap-y-1">
        <HomeLink href={routes.services.href}>Explore Services</HomeLink>
        <HomeLink href={routes.projects.href}>View Projects</HomeLink>
        <HomeLink href={routes.contact.href}>Contact Us</HomeLink>
      </Container>
    </nav>
  );
}
