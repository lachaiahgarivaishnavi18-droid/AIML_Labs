import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const parameters = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const dummy = "scrypt$00000000000000000000000000000000$" + "0".repeat(128);

export function strongPassword(value) {
  return typeof value === "string" && value.length >= 15 && Buffer.byteLength(value) <= 256;
}

export async function hashPassword(value) {
  if (!strongPassword(value)) throw new Error("Use at least 15 characters and no more than 256 bytes.");
  const salt = randomBytes(16);
  const digest = await derive(value, salt, 64, parameters);
  return `scrypt$${salt.toString("hex")}$${digest.toString("hex")}`;
}

export async function verifyPassword(value, stored) {
  const format = /^scrypt\$([a-f0-9]{32})\$([a-f0-9]{128})$/;
  const match = format.exec(stored ?? "") ?? format.exec(dummy);
  const digest = await derive(value, Buffer.from(match[1], "hex"), 64, parameters);
  return timingSafeEqual(digest, Buffer.from(match[2], "hex")) && Boolean(stored && format.test(stored));
}
