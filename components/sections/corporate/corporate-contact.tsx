import { ContactInfoCard } from "../contact/contact-info-card";
import { company } from "@/data/company";

export function CorporateContact({ includeHr = true }: { includeHr?: boolean }) {
  return (
    <div className={includeHr ? "grid gap-4 sm:grid-cols-2" : "max-w-md"}>
      <ContactInfoCard title="Business Enquiries" {...company.business} />
      {includeHr && <ContactInfoCard title="HR & Careers Enquiries" {...company.hr} careers />}
    </div>
  );
}
