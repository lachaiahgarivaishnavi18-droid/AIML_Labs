import Link from "next/link";
import { Network } from "lucide-react";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";

const footerGroups = [
  { title: "Company", links: [routes.about, routes.team, { ...routes.careers, label: "Careers" }, routes.projects] },
  { title: "Services", links: [
    { ...routes.ai, label: "AI & Machine Learning" },
    { ...routes.services, label: "Data Science" },
    routes.data,
    { ...routes.cloud, label: "Cloud Solutions" },
  ] },
  { title: "Resources", links: [{ ...routes.blog, label: "Blog" }, routes.studies, routes.faq, routes.downloads] },
];

export function HomeFooter() {
  return (
    <footer className="home-footer premium-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={routes.home.href} className="footer-brand-link">
              <span className="brand-mark"><Network size={22} strokeWidth={1.8} aria-hidden="true" /></span>
              <span>{company.brand}</span>
            </Link>
            <p>{company.name}</p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={`Footer ${group.title}`}>
              <h2>{group.title}</h2>
              <ul>{group.links.map(({ label, href }) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
            </nav>
          ))}
          <div>
            <h2>Contact</h2>
            <address>
              {([{ label: "HR", ...company.hr }, { label: "Business", ...company.business }]).map(({ label, email, phone }) => (
                <div key={label}>
                  <strong>{label}</strong>
                  <a href={`mailto:${email}`}>{email}</a>
                  <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
                </div>
              ))}
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} {company.name}. All rights reserved.</p>
          <ul>
            <li><Link href={routes.privacy.href}>{routes.privacy.label}</Link></li>
            <li><Link href={routes.terms.href}>{routes.terms.label}</Link></li>
            <li><Link href={routes.cookies.href}>{routes.cookies.label}</Link></li>
            <li><Link href={routes.compliance.href}>{routes.compliance.label}</Link></li>
            <li><Link href={routes.certifications.href}>{routes.certifications.label}</Link></li>
            <li><Link href={routes.partners.href}>{routes.partners.label}</Link></li>
            <li><Link href={routes.engagement.href}>{routes.engagement.label}</Link></li>
            <li><Link href={routes.become.href}>{routes.become.label}</Link></li>
            <li><Link href={routes.testimonials.href}>{routes.testimonials.label}</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
