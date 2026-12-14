import { Building2, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/container";
import { milestones } from "@/data/about";
import { formatHomeDate } from "@/lib/home-date";
import { SectionHeading } from "../section-heading";

export function CompanyTimeline({title="Our Journey"}: {title?:string} = {}) {
  return (
    <section className="home-section bg-mist" aria-labelledby="about-journey">
      <Container>
        <SectionHeading id="about-journey" title={title} />
        <ol className="about-timeline">
          {milestones.map(({ date, title, description }) => (
            <li key={title} className="about-timeline-item">
              <span className="about-timeline-marker">
                {date ? <Building2 size={19} aria-hidden="true" /> : <CalendarDays size={19} aria-hidden="true" />}
              </span>
              <div className="about-milestone" data-pending={!date}>
                {date ? <time dateTime={date}>{formatHomeDate(date)}</time> : <p className="about-status">Awaiting verification</p>}
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
