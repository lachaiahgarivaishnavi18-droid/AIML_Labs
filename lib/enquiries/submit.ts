import { isIP } from "node:net";
import { databaseConfigured } from "@/lib/admin/db";
import { markDelivery, reserveEnquiry } from "@/lib/admin/enquiries";
import { enquiryFields, attachmentRules, type EnquiryKind, type EnquiryResponse } from "@/data/enquiry-forms";
import { validateEnquiry } from "@/lib/enquiry-validation";
import { prepareAttachment } from "./attachment";
import { MailUnavailable, sendEnquiry } from "./mailer";

const windowMs = 10 * 60_000;
const receiptLifetime = 60 * 60_000;
const attempts = new Map<string, { count: number; expires: number }>();
const receipts = new Map<string, { accepted: boolean; expires: number }>();
let lastSweep = 0;

function response(status: number, body: EnquiryResponse, retryAfter?: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (retryAfter) headers.set("Retry-After", String(retryAfter));
  return Response.json(body, { status, headers });
}

function failure(status: number, message: string) {
  return response(status, { ok: false, message });
}

function limitFor(key: string, now: number, max: number) {
  const entry = attempts.get(key);
  if (!entry || entry.expires <= now) {
    attempts.set(key, { count: 1, expires: now + windowMs });
    return 0;
  }
  if (entry.count >= max) return Math.ceil((entry.expires - now) / 1000);
  entry.count++;
  return 0;
}

function sweep(now: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, entry] of attempts) if (entry.expires <= now) attempts.delete(key);
  for (const [key, entry] of receipts) if (entry.expires <= now) receipts.delete(key);
}

async function boundedForm(request: Request, type: string, maxBytes: number) {
  if (Number(request.headers.get("content-length")) > maxBytes) return null;
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");

  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      void reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  return new Response(Buffer.concat(chunks, size), { headers: { "Content-Type": type } }).formData();
}

export async function submitEnquiry(request: Request, kind: EnquiryKind) {
  const expectedOrigin = process.env.ENQUIRY_ORIGIN || new URL(request.url).origin;
  if (request.headers.get("origin") !== expectedOrigin || request.headers.get("sec-fetch-site") === "cross-site") {
    return failure(403, "Open the form on the AIML Labs website to submit it.");
  }

  const type = request.headers.get("content-type") ?? "";
  if (!/^multipart\/form-data\s*;/i.test(type)) return failure(415, "Unsupported form format.");

  const id = request.headers.get("idempotency-key") ?? "";
  if (!/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(id)) {
    return failure(400, "Reload the page and try again.");
  }

  const key = `${kind}:${id.toLowerCase()}`;
  const now = Date.now();
  sweep(now);
  const useDatabase = databaseConfigured();
  const previous = useDatabase ? undefined : receipts.get(key);
  if (previous && previous.expires > now) {
    return previous.accepted ? response(200, { ok: true }) :
      failure(409, "This enquiry is already being processed. Please wait before trying again.");
  }

  const proxyHeader = process.env.ENQUIRY_TRUSTED_IP_HEADER;
  const ip = proxyHeader ? request.headers.get(proxyHeader)?.trim() : undefined;
  const retryAfter = limitFor(`${kind}:global`, now, 60) ||
    (ip && isIP(ip) ? limitFor(`${kind}:${ip}`, now, 8) : 0);
  if (retryAfter) return response(429, { ok: false, message: "Too many attempts. Please try again later." }, retryAfter);

  if (!useDatabase) receipts.set(key, { accepted: false, expires: now + receiptLifetime });
  const attachmentRule = attachmentRules[kind];
  let accepted = false;
  try {
    let form: FormData | null;
    try {
      form = await boundedForm(request, type, 65_536 + (attachmentRule?.limit ?? 0));
    } catch {
      return failure(400, "The submitted form could not be read.");
    }
    if (!form) return failure(413, "The submission is too large.");

    const allowedFields = new Set(enquiryFields[kind].map(({ name }) => name));
    if (attachmentRule) allowedFields.add("attachment");
    if ([...form.keys()].some((name) => !allowedFields.has(name))) return failure(400, "The form contains an unexpected field.");

    const { values, errors, attachment } = validateEnquiry(kind, form);
    if (Object.keys(errors).length) return response(422, { ok: false, message: "Check the highlighted fields.", errors });

    const prepared = attachment && attachmentRule ? await prepareAttachment(attachment, attachmentRule) : undefined;
    if (prepared === null) {
      return response(422, { ok: false, message: "Check the highlighted fields.",
        errors: { attachment: attachmentRule?.invalidContent ?? "This file could not be accepted." } });
    }

    const reservation = await reserveEnquiry(kind, id, values, prepared?.content);
    if (reservation.state === "sent") return response(200, { ok: true });
    if (reservation.state === "conflict") return failure(409, "This submission ID is already in use.");
    try {
      await sendEnquiry(kind, values, prepared);
    } catch (error) {
      if (reservation.id) await markDelivery(reservation.id, "failed");
      throw error;
    }
    if (reservation.id) await markDelivery(reservation.id, "sent");
    accepted = true;
    if (!useDatabase) receipts.set(key, { accepted: true, expires: Date.now() + receiptLifetime });
    return response(200, { ok: true });
  } catch (error) {
    if (error instanceof MailUnavailable) return failure(503, "The form is temporarily unavailable. Please use the email or phone links.");
    return failure(502, "We could not confirm receipt of your enquiry. Please try again or contact us directly.");
  } finally {
    if (!accepted) receipts.delete(key);
  }
}
