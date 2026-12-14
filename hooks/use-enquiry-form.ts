"use client";

import { useRef, useState, type FormEvent } from "react";
import type { EnquiryKind, EnquiryResponse, FieldErrors } from "@/data/enquiry-forms";
import { validateEnquiry } from "@/lib/enquiry-validation";

export function useEnquiryForm(kind: EnquiryKind) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "success">("idle");
  const locked = useRef(false);
  const requestId = useRef<string | null>(null);
  const notice = useRef<HTMLDivElement>(null);

  function report(text: string, fieldErrors: FieldErrors = {}) {
    setErrors(fieldErrors);
    setMessage(text);
    requestAnimationFrame(() => notice.current?.focus());
  }

  function clearField(name: string) {
    requestId.current = null;
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current || state === "success") return;

    const form = new FormData(event.currentTarget);
    const { errors: validationErrors } = validateEnquiry(kind, form);
    if (Object.keys(validationErrors).length) {
      report("Check the highlighted fields.", validationErrors);
      return;
    }

    locked.current = true;
    setErrors({});
    setMessage("");
    setState("sending");
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch(`/api/${kind}`, {
        method: "POST",
        headers: { "Idempotency-Key": requestId.current },
        body: form,
        signal: AbortSignal.timeout(35_000),
      });
      const result = await response.json() as EnquiryResponse;
      if (response.ok && result.ok === true) {
        setState("success");
        requestAnimationFrame(() => notice.current?.focus());
        return;
      }
      report(result.ok === false ? result.message : "We could not confirm receipt. Please try again.",
        result.ok === false ? result.errors : undefined);
    } catch {
      report("We could not confirm receipt. Please try again or use the email or phone links.");
    } finally {
      locked.current = false;
      setState((current) => current === "success" ? current : "idle");
    }
  }

  return { errors, message, state, notice, clearField, submit };
}
