import Image from "next/image";
import { Handshake } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { ApprovedPartner } from "@/data/business";
import { HomeLink } from "../home-link";

export function PartnerCard({ partner }: { partner: ApprovedPartner }) {
  return (
    <Card className="home-card home-hover h-full">
      {partner.approvedLogo ? (
        <div className="business-approved-media">
          <Image src={partner.approvedLogo.src} alt={partner.approvedLogo.alt} fill sizes="112px" className="object-contain" />
        </div>
      ) : <span className="home-icon"><Handshake aria-hidden="true" /></span>}
      <h3>{partner.name}</h3>
      <p className="font-medium">{partner.category}</p>
      <p>{partner.description}</p>
      {partner.website && <HomeLink href={partner.website}>Visit {partner.name}</HomeLink>}
    </Card>
  );
}
