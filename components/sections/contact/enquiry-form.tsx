"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { attachmentRules, enquiryFields, quoteFieldGroups, type EnquiryField, type EnquiryKind } from "@/data/enquiry-forms";
import { routes } from "@/data/navigation";
import { policyApproval } from "@/data/policy-status";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { FileUpload } from "./file-upload";
import { FieldError, fieldAttributes, FormField } from "./form-field";
import { FormError, FormSuccess } from "./form-feedback";
import { FormSelect } from "./form-select";

const submitLabels: Record<EnquiryKind, string> = {
  contact: "Send Enquiry",
  quote: "Send Quote Request",
  "training-enquiry": "Send Training Enquiry",
  "workshop-enquiry": "Send Workshop Enquiry",
  "internship-application": "Share Internship Interest",
  "career-application": "Share Career Profile",
  "partnership-enquiry": "Send Partnership Enquiry",
  "business-enquiry": "Send Business Enquiry",
  "proposal-request": "Send Proposal Request",
};

export function EnquiryForm({ kind, initialValues }: {
  kind: EnquiryKind;
  initialValues?: Readonly<Record<string, string>>;
}) {
  const { errors, message, state, notice, clearField, submit } = useEnquiryForm(kind);
  const sending = state === "sending";
  const rule = attachmentRules[kind];
  const groups = kind === "quote" ? quoteFieldGroups : [{ title: "", fields: enquiryFields[kind] }];

  function fieldControl(field: EnquiryField) {
    const props = { field, prefix: kind, error: errors[field.name] };
    if (field.type === "select") return <FormSelect key={field.name} {...props} initialValue={initialValues?.[field.name]} />;
    if (field.type !== "checkbox") return <FormField key={field.name} {...props} />;

    const attributes = fieldAttributes(props);
    return (
      <div className="enquiry-wide" key={field.name}>
        <div className="enquiry-consent">
          <input type="checkbox" {...attributes} />
          <label htmlFor={attributes.id}>I consent to AIML Labs using the details I submit to respond to this request.</label>
        </div>
        <Link className="enquiry-inline-link" href={routes.privacy.href} target="_blank" rel="noopener">{policyApproval.privacy === "draft" ? "Read the draft Privacy Policy" : "Read the Privacy Policy"} (opens in a new tab)</Link>
        <FieldError id={attributes.id} error={props.error} />
      </div>
    );
  }

  if (state === "success") return <FormSuccess kind={kind} notice={notice} />;

  return (
    <form className="enquiry-form" method="post" action={`/api/${kind}`} encType="multipart/form-data" noValidate
      onSubmit={submit} aria-busy={sending}
      onChange={(event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) {
          clearField(target.name);
        }
      }}>
      <p className="enquiry-help">Fields marked * are required.</p>
      <FormError message={message} notice={notice} />
      <fieldset disabled={sending} className="enquiry-form-content">
        {groups.map(({ title, fields }) => {
          const controls = (
            <div className="enquiry-field-grid">
              {fields.map((field) => field.type === "checkbox" && rule ? (
                <div className="contents" key={field.name}>
                  <FileUpload id={`${kind}-attachment`} rule={rule} error={errors.attachment} onRemove={() => clearField("attachment")} />
                  {fieldControl(field)}
                </div>
              ) : fieldControl(field))}
            </div>
          );
          return title ? (
            <fieldset className="enquiry-form-group" key={title}><legend>{title}</legend>{controls}</fieldset>
          ) : <div key={kind}>{controls}</div>;
        })}
        <div className="enquiry-submit">
          <Button className="home-button" type="submit" disabled={sending}>
            {sending ? "Sending…" : submitLabels[kind]}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Button>
          {sending && <span role="status" className="sr-only">Sending your request</span>}
        </div>
      </fieldset>
    </form>
  );
}
