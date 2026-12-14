import { Download, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { ApprovedDocument } from "@/data/corporate-documents";
import { isAvailablePdf } from "@/lib/corporate-documents";

export function DownloadCard({ document }: { document: ApprovedDocument }) {
  if (!isAvailablePdf(document.file)) return null;

  return (
    <Card className="home-card h-full">
      <span className="home-icon"><FileText aria-hidden="true" /></span>
      <h3>{document.title}</h3><p>{document.description}</p>
      <div className="corporate-document-links">
        <a href={document.file} className="home-text-link">View PDF<span className="sr-only"> {document.title}</span></a>
        <a href={document.file} download className="home-text-link">Download PDF<span className="sr-only"> {document.title}</span><Download size={16} aria-hidden="true" /></a>
      </div>
    </Card>
  );
}
