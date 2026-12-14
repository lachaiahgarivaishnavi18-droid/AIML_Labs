import { createHash, randomUUID } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";
import { hashPassword } from "../lib/admin/password.mjs";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL before running the admin setup.");
const pool = new pg.Pool({ connectionString: url, max: 1 });
const cmd = process.argv[2];

async function migrate() {
  const db = await pool.connect();
  try {
    await db.query("BEGIN");
    await db.query("SELECT pg_advisory_xact_lock(741199210)");
    await db.query("CREATE SCHEMA IF NOT EXISTS aiml_cms");
    await db.query("CREATE TABLE IF NOT EXISTS aiml_cms.migrations (name text PRIMARY KEY, checksum text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now())");
    const dir = new URL("../db/migrations/", import.meta.url);
    for (const file of (await readdir(dir)).filter((name) => /^\d+_.+\.sql$/.test(name)).sort()) {
      const sql = (await readFile(new URL(file, dir), "utf8")).replace(/\r\n/g, "\n");
      const checksum = createHash("sha256").update(sql).digest("hex");
      const entry = (await db.query("SELECT checksum FROM aiml_cms.migrations WHERE name=$1", [file])).rows[0];
      const legacyChecksum = createHash("sha256").update(sql.replace(/\n/g, "\r\n")).digest("hex");
      if (entry && ![checksum, legacyChecksum].includes(entry.checksum)) throw new Error(`Applied migration has changed: ${file}`);
      if (!entry) {
        await db.query(sql);
        await db.query("INSERT INTO aiml_cms.migrations(name,checksum) VALUES ($1,$2)", [file, checksum]);
      }
    }
    await db.query("COMMIT");
    console.log("CMS migrations are ready.");
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  } finally {
    db.release();
  }
}

async function createUser() {
  const email = process.env.ADMIN_BOOTSTRAP_EMAIL?.trim().toLowerCase();
  const role = process.env.ADMIN_BOOTSTRAP_ROLE || "admin";
  if (!email || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) throw new Error("Set a valid ADMIN_BOOTSTRAP_EMAIL.");
  if (!["admin", "editor", "staff"].includes(role)) throw new Error("Choose admin, editor, or staff.");
  const hash = await hashPassword(process.env.ADMIN_BOOTSTRAP_PASSWORD);
  const result = await pool.query(
    `WITH account AS (
      INSERT INTO aiml_cms.admin_users(id,email,password_hash,role) VALUES ($1,$2,$3,$4)
      ON CONFLICT (email) DO NOTHING RETURNING id
    ) INSERT INTO aiml_cms.audit(action,entity,target_id) SELECT 'provision','admin',id FROM account`,
    [randomUUID(), email, hash, role],
  );
  if (!result.rowCount) throw new Error("An account with this email already exists.");
  console.log("Administrator account created.");
}

try {
  if (cmd === "migrate") await migrate();
  else if (cmd === "create-user") await createUser();
  else throw new Error("Run with migrate or create-user.");
} finally {
  await pool.end();
}
