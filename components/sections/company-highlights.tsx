import { Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { formatHomeDate } from "@/lib/home-date";
import { SectionHeading } from "./section-heading";

export function CompanyHighlights() {
  return (
    <section className="home-section bg-white" aria-labelledby="highlights-title">
      <Container className="grid items-center gap-7 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <SectionHeading id="highlights-title" title="Company Highlights" />
        <ol className="milestone-list">
          <li>
            <Card className="home-card milestone-card">
              <span className="home-icon"><Building2 aria-hidden="true" /></span>
              <div>
                <time dateTime={company.incorporatedOn}>{formatHomeDate(company.incorporatedOn)}</time>
                <h3>Company incorporation</h3>
                <p>{company.name} was incorporated.</p>
              </div>
            </Card>
          </li>
        </ol>
      </Container>
    </section>
  );
}
