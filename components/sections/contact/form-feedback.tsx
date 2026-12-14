import { CheckCircle2, CircleAlert } from "lucide-react";
import type { Ref } from "react";
import type { EnquiryKind } from "@/data/enquiry-forms";

export function FormSuccess({ kind, notice }: { kind: EnquiryKind; notice: Ref<HTMLDivElement> }) {
  const profile = kind === "internship-application" || kind === "career-application";
  const title = kind === "quote" ? "Quote request received" :
    kind === "proposal-request" ? "Proposal request received" : profile ? "Profile sent" : "Enquiry received";
  return (
    <div className="enquiry-notice enquiry-success" role="status" ref={notice} tabIndex={-1}>
      <CheckCircle2 aria-hidden="true" />
      <div><h3>{title}</h3>
        <p>{profile ? "Thank you. Your profile was sent to the HR team for future consideration." :
          "Thank you. AIML Labs has received your details for review."}</p></div>
    </div>
  );
}

export function FormError({ message, notice }: { message: string; notice: Ref<HTMLDivElement> }) {
  if (!message) return null;
  return (
    <div className="enquiry-notice enquiry-error" role="alert" ref={notice} tabIndex={-1}>
      <CircleAlert aria-hidden="true" /><p>{message}</p>
    </div>
  );
}
