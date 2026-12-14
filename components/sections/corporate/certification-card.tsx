import { BadgeCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { ApprovedCertification } from "@/data/corporate-documents";
import { isAvailablePdf } from "@/lib/corporate-documents";
import { formatHomeDate } from "@/lib/home-date";

export function CertificationCard({ certification }: { certification: ApprovedCertification }) {
  const { name, issuer, issuedOn, validUntil, evidence } = certification;
  return (
    <Card className="home-card h-full">
      <span className="home-icon"><BadgeCheck aria-hidden="true" /></span>
      <h3>{name}</h3><p>{issuer}</p>
      <dl className="corporate-document-facts">
        <div><dt>Issued</dt><dd><time dateTime={issuedOn}>{formatHomeDate(issuedOn)}</time></dd></div>
        {validUntil && <div><dt>Valid Through</dt><dd><time dateTime={validUntil}>{formatHomeDate(validUntil)}</time></dd></div>}
      </dl>
      {evidence && isAvailablePdf(evidence) && (
        <a href={evidence} className="home-text-link">View Certificate (PDF)<span className="sr-only"> for {name}</span></a>
      )}
    </Card>
  );
}
