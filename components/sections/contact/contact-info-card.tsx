import { BriefcaseBusiness, Mail, Phone, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ContactInfoCard({ title, email, phone, careers = false }: {
  title: string;
  email: string;
  phone: string;
  careers?: boolean;
}) {
  const Icon = careers ? Users : BriefcaseBusiness;
  return (
    <Card className="home-card enquiry-contact-card">
      <span className="home-icon"><Icon aria-hidden="true" /></span>
      <h3>{title}</h3>
      <address>
        <a href={`mailto:${email}`}><Mail size={16} aria-hidden="true" />{email}</a>
        <a href={`tel:${phone.replaceAll(" ", "")}`}><Phone size={16} aria-hidden="true" />{phone}</a>
      </address>
    </Card>
  );
}
