import { attachmentRules, enquiryFields, type AttachmentRule, type EnquiryKind, type FieldErrors } from "@/data/enquiry-forms";

export function isEmail(value: string) {
  return value.length <= 254 && /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i.test(value)
    && !/[\r\n]/.test(value);
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d(). -]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
}

export function validateAttachment(file: File, rule: AttachmentRule) {
  if (!file.size) return "Choose a non-empty file.";
  if (rule.format === "resume") {
    if (file.size > rule.limit) return "The resume must be 256 KB or smaller.";
    if (!/\.txt$/i.test(file.name) || !["text/plain", "application/octet-stream", ""].includes(file.type)) {
      return "Choose a plain-text resume (.txt).";
    }
    return;
  }
  if (file.size > rule.limit) return "The attachment must be 3 MB or smaller.";
  if (!((file.type === "image/jpeg" && /\.jpe?g$/i.test(file.name)) ||
    (file.type === "image/png" && /\.png$/i.test(file.name)))) {
    return "Choose a PNG or JPEG image.";
  }
}

function validProfileUrl(value: string, linkedin: boolean) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password &&
      (!linkedin || ((url.hostname === "www.linkedin.com" || url.hostname === "linkedin.com") && url.pathname.startsWith("/in/")));
  } catch {
    return false;
  }
}

export function validateEnquiry(kind: EnquiryKind, form: FormData) {
  const errors: FieldErrors = {};
  const values: Record<string, string> = {};

  for (const field of enquiryFields[kind]) {
    const entries = form.getAll(field.name);
    const raw = entries[0];
    if (entries.length > 1 || (raw !== undefined && typeof raw !== "string")) {
      errors[field.name] = `Enter one value for ${field.label.toLowerCase()}.`;
      continue;
    }

    if (field.type === "checkbox") {
      if (raw !== "on") errors[field.name] = "Confirm that we may use your details to respond.";
      else values[field.name] = "Yes";
      continue;
    }

    const value = (raw ?? "").replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();

    if (!value) {
      if (field.required) errors[field.name] = field.type === "select"
        ? `Select ${field.label.toLowerCase()}.`
        : `Enter your ${field.label.toLowerCase()}.`;
      continue;
    }
    if (field.maxLength && value.length > field.maxLength) {
      errors[field.name] = `Use ${field.maxLength} characters or fewer.`;
    } else if (field.type === "email" && (!isEmail(value) || /[\r\n]/.test(raw ?? ""))) {
      errors[field.name] = "Enter a valid email address.";
    } else if (field.type === "tel" && !isPhone(value)) {
      errors[field.name] = "Enter a phone number with 7 to 15 digits.";
    } else if (field.type === "url" && !validProfileUrl(value, field.name === "linkedin")) {
      errors[field.name] = field.name === "linkedin" ? "Enter a valid HTTPS LinkedIn profile URL." : "Enter a valid HTTPS URL.";
    } else if (field.options && !field.options.includes(value)) {
      errors[field.name] = "Choose one of the listed options.";
    } else {
      values[field.name] = value;
    }
  }

  let attachment: File | undefined;
  const files = form.getAll("attachment");
  const file = files[0];
  const rule = attachmentRules[kind];
  if (files.length > 1 || (file !== undefined && (!rule || typeof file === "string"))) {
    errors.attachment = "Only one file can be attached.";
  } else if (rule && file && typeof file !== "string" && (file.name || file.size)) {
    const error = validateAttachment(file, rule);
    if (error) errors.attachment = error;
    else attachment = file;
  } else if (rule?.required) {
    errors.attachment = "Attach your plain-text resume (.txt).";
  }

  return { values, errors, attachment };
}
