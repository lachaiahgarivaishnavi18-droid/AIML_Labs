import { Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { about } from "@/data/about";
import { company } from "@/data/company";
import { companyPublication, companyServiceAreas } from "@/data/company-content";
import { routes } from "@/data/navigation";
import { formatHomeDate } from "@/lib/home-date";
import { ContactInfoCard } from "../contact/contact-info-card";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";
import { MissionVision } from "./mission-vision";

export function CompanyProfile() {
  const { profilePdf } = companyPublication;
  return (
    <>
      <section className="home-section bg-mist" aria-labelledby="company-profile-overview">
        <Container className="project-technology-grid">
          <div>
            <SectionHeading id="company-profile-overview" title="Company Overview" description={about.overview[0]} />
            <dl className="about-facts">
              <div><dt>Company Name</dt><dd>{company.name}</dd></div>
              <div><dt>Incorporation Date</dt><dd><time dateTime={company.incorporatedOn}>{formatHomeDate(company.incorporatedOn)}</time></dd></div>
            </dl>
          </div>
          <Card className="home-card">
            <h3>Company Profile PDF</h3>
            {profilePdf ? (
              <a href={profilePdf} download className="button button--primary home-button">Download Company Profile <Download size={16} aria-hidden="true" /></a>
            ) : (
              <>
                <p>The company profile PDF is awaiting approval. Contact the business team for available company information.</p>
                <Button disabled aria-describedby="company-pdf-status">Download Company Profile <Download size={16} aria-hidden="true" /></Button>
                <span id="company-pdf-status" className="text-sm text-muted">Approved download pending</span>
                <HomeLink href={routes.contact.href}>Request Company Profile</HomeLink>
              </>
            )}
          </Card>
        </Container>
      </section>
      <MissionVision compact />
      <section className="home-section bg-mist" aria-labelledby="company-services">
        <Container>
          <SectionHeading id="company-services" title="Service Areas" />
          <ul className="home-four-grid">
            {companyServiceAreas.map(({ label, href }) => (
              <li key={label} className="surface-card"><HomeLink href={href}>{label}</HomeLink></li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="home-section bg-white" aria-labelledby="company-profile-contact">
        <Container>
          <SectionHeading id="company-profile-contact" title="Contact Information" />
          <div className="project-technology-grid">
            <ContactInfoCard title="Business Enquiries" {...company.business} />
            <ContactInfoCard title="HR & Careers Enquiries" {...company.hr} careers />
          </div>
        </Container>
      </section>
    </>
  );
}
