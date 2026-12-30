import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";

type QueryResult<T> = { rows: T[] };

const cache = globalThis as unknown as {
  dbPool?: pg.Pool;
  dbLocal?: Promise<PGlite>;
  dbReady?: Promise<void>;
};

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  await ensureMigrated();
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.dbPool.query(text, params)).rows as T[];
  }
  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  const result = (await (await cache.dbLocal).query(text, params)) as QueryResult<T>;
  return result.rows;
}

export async function execSql(text: string): Promise<void> {
  await ensureMigrated();
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    await cache.dbPool.query(text);
    return;
  }
  cache.dbLocal ??= startLocal();
  await (await cache.dbLocal).exec(text);
}

async function ensureMigrated(): Promise<void> {
  cache.dbReady ??= (async () => {
    if (databaseUrl !== "") {
      await migratePostgres();
      return;
    }
    cache.dbLocal ??= startLocal();
    await cache.dbLocal;
  })().catch((error: unknown) => {
    cache.dbReady = undefined;
    throw error;
  });
  await cache.dbReady;
}

async function migratePostgres(): Promise<void> {
  // Next.js prerenders pages during `next build`, before scripts/migrate.mjs runs.
  // Apply pending migrations on the first Postgres connection so that build can query.
  const client = new pg.Client({
    connectionString: process.env.DATABASE_URL_UNPOOLED?.trim() || databaseUrl,
  });
  await client.connect();
  try {
    await client.query("set lock_timeout = '60s'");
    await client.query("select pg_advisory_lock(7272741)");
    await client.query(
      "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    const done = new Set(
      (await client.query<{ name: string }>("select name from schema_migrations")).rows.map((row) => row.name),
    );
    const dir = path.join(process.cwd(), "migrations");
    const files = (await readdir(dir).catch(() => [])).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files.filter((name) => !done.has(name))) {
      const migration = await readFile(path.join(dir, file), "utf8");
      await client.query("begin");
      try {
        await client.query(migration);
        await client.query("insert into schema_migrations (name) values ($1)", [file]);
        await client.query("commit");
      } catch (error) {
        await client.query("rollback");
        throw error;
      }
    }
  } finally {
    await client.query("select pg_advisory_unlock(7272741)").catch(() => undefined);
    await client.end();
  }
}

export async function ensureReady(): Promise<void> {
  await ensureMigrated();
  const seeded = globalThis as unknown as { cleanbidSeeded?: Promise<void> };
  seeded.cleanbidSeeded ??= import("./seed")
    .then((mod) => mod.seedIfNeeded())
    .catch((error: unknown) => {
      seeded.cleanbidSeeded = undefined;
      throw error;
    });
  await seeded.cleanbidSeeded;
}

async function startLocal(): Promise<PGlite> {
  const dataDir = process.env.CLEANBID_PGLITE_DIR?.trim() || ".pglite";
  const building = process.env.NEXT_PHASE === "phase-production-build";
  const memory = building || process.env.CLEANBID_PGLITE_MEMORY === "1";
  const db = new PGlite(memory ? undefined : dataDir);
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set(
      (await db.query<{ name: string }>("select name from schema_migrations")).rows.map((r) => r.name),
    );
    const dir = path.join(process.cwd(), "migrations");
    const files = (await readdir(dir).catch(() => [])).filter((f) => f.endsWith(".sql")).sort();
    for (const file of files.filter((f) => !done.has(f))) {
      const migration = await readFile(path.join(dir, file), "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}

export async function withSeedLock<T>(fn: () => Promise<T>): Promise<T> {
  if (databaseUrl === "") return fn();
  const client = new pg.Client({
    connectionString: process.env.DATABASE_URL_UNPOOLED?.trim() || databaseUrl,
  });
  await client.connect();
  try {
    await client.query("select pg_advisory_lock(7272742)");
    return await fn();
  } finally {
    await client.query("select pg_advisory_unlock(7272742)").catch(() => undefined);
    await client.end();
  }
}

export function newId(prefix = "id"): string {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
}
