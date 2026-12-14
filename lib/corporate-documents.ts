import { closeSync, openSync, readSync, realpathSync, statSync } from "node:fs";
import path from "node:path";
import type { CorporatePdfPath } from "@/data/corporate-documents";

export function isAvailablePdf(file: CorporatePdfPath) {
  if (!/^\/downloads\/[a-z\d][a-z\d._-]*\.pdf$/i.test(file)) return false;
  try {
    const dir = realpathSync(path.join(process.cwd(), "public", "downloads"));
    const resolved = realpathSync(path.join(dir, path.basename(file)));
    if (path.dirname(resolved) !== dir) return false;
    const stat = statSync(resolved);
    if (!stat.isFile() || stat.size < 5) return false;
    const handle = openSync(resolved, "r");
    try {
      const header = Buffer.alloc(5);
      return readSync(handle, header, 0, header.length, 0) === header.length &&
        header.toString("ascii") === "%PDF-";
    } finally {
      closeSync(handle);
    }
  } catch {
    return false;
  }
}
