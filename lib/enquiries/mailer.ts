import nodemailer from "nodemailer";
import { careerEnquiry, enquiryFields, type EnquiryKind } from "@/data/enquiry-forms";
import { isEmail } from "@/lib/enquiry-validation";
import type { prepareAttachment } from "./attachment";

type Attachment = NonNullable<Awaited<ReturnType<typeof prepareAttachment>>>;

export class MailUnavailable extends Error {}

const businessKinds: readonly EnquiryKind[] = ["quote", "partnership-enquiry", "business-enquiry", "proposal-request"];

const entities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};
const escape = (text: string) => text.replace(/[&<>"']/g, (character) => entities[character]);

export async function sendEnquiry(kind: EnquiryKind, values: Record<string, string>, attachment?: Attachment) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, SMTP_LOCAL_TEST,
    CONTACT_EMAIL, BUSINESS_EMAIL, HR_EMAIL } = process.env;
  const recipient = businessKinds.includes(kind) ? BUSINESS_EMAIL :
    kind === "contact" && values.enquiryType !== careerEnquiry ? CONTACT_EMAIL : HR_EMAIL;
  const port = Number(SMTP_PORT ?? 587);
  const test = SMTP_LOCAL_TEST === "1" && SMTP_HOST === "127.0.0.1";
  if (!SMTP_HOST || !SMTP_FROM || !isEmail(SMTP_FROM) || !recipient || !isEmail(recipient)
    || !Number.isInteger(port) || port < 1 || port > 65535
    || (!test && (!SMTP_USER || !SMTP_PASSWORD))) throw new MailUnavailable();

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: !test && port === 465,
    requireTLS: !test && port !== 465,
    ignoreTLS: test,
    auth: test ? undefined : { user: SMTP_USER!, pass: SMTP_PASSWORD! },
    disableFileAccess: true,
    disableUrlAccess: true,
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });
  const titles: Record<EnquiryKind, string> = {
    contact: "New website enquiry",
    quote: "New quotation request",
    "training-enquiry": "New training enquiry",
    "workshop-enquiry": "New workshop enquiry",
    "internship-application": "New internship profile",
    "career-application": "New career profile",
    "partnership-enquiry": "New partnership enquiry",
    "business-enquiry": "New business enquiry",
    "proposal-request": "New proposal request",
  };
  const title = titles[kind];
  const rows = enquiryFields[kind].flatMap(({ name, label }) => values[name] ? [[label, values[name]]] : []);
  if (attachment) rows.push(["Attachment", attachment.filename]);

  const table = rows.map(([label, value]) =>
    `<tr><th scope="row" style="text-align:left;padding:12px;border-bottom:1px solid #dce3ef">${escape(label)}</th><td style="padding:12px;border-bottom:1px solid #dce3ef">${escape(value).replace(/\n/g, "<br>")}</td></tr>`).join("");

  const result = await transporter.sendMail({
    from: { name: "AIML Labs Website", address: SMTP_FROM },
    to: { address: recipient, name: "AIML Labs" },
    replyTo: { name: "", address: values.email },
    subject: `AIML Labs | ${title}`,
    text: `${title}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n\n")}`,
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#f5f7fb;padding:24px;font:16px Arial,sans-serif;color:#0b1220"><div style="max-width:680px;margin:auto;background:white"><header style="padding:20px;background:#0b1220;color:#fff"><p style="margin:0 0 8px">AIML Labs</p><h1 style="font-size:24px;margin:0">${title}</h1></header><table style="width:100%;border-collapse:collapse;overflow-wrap:anywhere">${table}</table></div></body></html>`,
    attachments: attachment ? [attachment] : undefined,
  });
  if (!result.accepted.length || result.rejected.length) throw new Error("SMTP rejected the enquiry");
}
