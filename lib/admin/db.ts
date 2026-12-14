import { Pool, type PoolClient, type QueryResultRow } from "pg";

const shared = globalThis as typeof globalThis & { aimlPool?: Pool };
export function databaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

function database() {
  if (!process.env.DATABASE_URL) throw new Error("The CMS database is not configured.");
  if (shared.aimlPool) return shared.aimlPool;
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 5000,
    statement_timeout: 10000,
  });
  pool.on("error", () => console.error("An idle CMS database connection failed."));
  shared.aimlPool = pool;
  return pool;
}

export async function query<Row extends QueryResultRow = QueryResultRow>(sql: string, parameters: unknown[] = []) {
  return database().query<Row>(sql, parameters);
}

export async function transaction<T>(work: (db: PoolClient) => Promise<T>) {
  const db = await database().connect();
  try {
    await db.query("BEGIN");
    const result = await work(db);
    await db.query("COMMIT");
    return result;
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  } finally {
    db.release();
  }
}

export async function audit(db: PoolClient, actor: string | null, action: string, entity: string, target?: string) {
  await db.query("INSERT INTO aiml_cms.audit(actor_id,action,entity,target_id) VALUES ($1,$2,$3,$4)", [actor, action, entity, target ?? null]);
}
