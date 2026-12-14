import { CalendarDays, Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { formatHomeDate } from "@/lib/home-date";
import { SectionHeading } from "../section-heading";

export function AboutCompanyInfo() {
  return (
    <section className="home-section bg-white" aria-labelledby="about-company-information">
      <Container className="grid items-center gap-4 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <SectionHeading id="about-company-information" title="Company Information" />
        <dl className="about-facts">
          <div>
            <dt><Building2 size={18} aria-hidden="true" />Company</dt>
            <dd>{company.name}</dd>
          </div>
          <div>
            <dt><CalendarDays size={18} aria-hidden="true" />Incorporation date</dt>
            <dd><time dateTime={company.incorporatedOn}>{formatHomeDate(company.incorporatedOn)}</time></dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
