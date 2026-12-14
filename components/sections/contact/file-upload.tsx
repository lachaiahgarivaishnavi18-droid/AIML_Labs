"use client";

import { useRef, useState } from "react";
import { Paperclip } from "lucide-react";
import type { AttachmentRule } from "@/data/enquiry-forms";
import { validateAttachment } from "@/lib/enquiry-validation";
import { FieldError } from "./form-field";

export function FileUpload({ id, rule, error, onRemove }: {
  id: string; rule: AttachmentRule; error?: string; onRemove: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [localError, setLocalError] = useState("");
  const message = error || localError;

  return (
    <div className="enquiry-file enquiry-wide">
      <label htmlFor={id} className="enquiry-label">
        <Paperclip size={17} aria-hidden="true" /> {rule.label} {rule.required
          ? <span aria-hidden="true">*</span> : <span className="enquiry-optional">(optional)</span>}
      </label>
      <p className="enquiry-help" id={`${id}-help`}>{rule.hint}</p>
      <input ref={input} id={id} type="file" name="attachment" accept={rule.accept} required={rule.required}
        aria-invalid={message ? true : undefined}
        aria-describedby={`${id}-help${message ? ` ${id}-error` : ""}`}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          setFileName(file?.name ?? "");
          setLocalError(file ? validateAttachment(file, rule) ?? "" : "");
        }} />
      {fileName && (
        <div className="enquiry-file-selection">
          <span>{fileName}</span>
          <button type="button" onClick={() => {
            if (input.current) {
              input.current.value = "";
              input.current.focus();
            }
            setFileName("");
            setLocalError("");
            onRemove();
          }}>{rule.format === "resume" ? "Remove resume" : "Remove attachment"}</button>
        </div>
      )}
      <FieldError id={id} error={message} />
    </div>
  );
}
