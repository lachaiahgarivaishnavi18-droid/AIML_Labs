import sharp from "sharp";
import type { AttachmentRule } from "@/data/enquiry-forms";
import { validateAttachment } from "@/lib/enquiry-validation";

export async function prepareAttachment(file: File, rule: AttachmentRule) {
  if (validateAttachment(file, rule)) return null;

  try {
    const source = Buffer.from(await file.arrayBuffer());
    if (rule.format === "resume") {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(source).trim();
      if (!text || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text) || /^%PDF-/.test(text)) return null;
      return {
        filename: "resume.txt",
        content: Buffer.from(text.replace(/\r\n?/g, "\n"), "utf8"),
        contentType: "text/plain; charset=utf-8",
      };
    }
    const format = file.type === "image/png" ? "png" : "jpeg";
    const hasSignature = format === "png"
      ? source.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
      : source.subarray(0, 3).equals(Buffer.from([255, 216, 255]));
    if (!hasSignature) return null;

    const image = sharp(source, { failOn: "warning", limitInputPixels: 12_000_000 });
    const metadata = await image.metadata();
    if (metadata.format !== format || (metadata.pages ?? 1) > 1) return null;

    const content = await image.rotate().resize({
      width: 2000, height: 2000, fit: "inside", withoutEnlargement: true,
    }).flatten({ background: "#ffffff" }).jpeg({ quality: 86 }).toBuffer();
    return { filename: "project-attachment.jpg", content, contentType: "image/jpeg" };
  } catch {
    return null;
  }
}
