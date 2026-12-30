import { headers } from "next/headers";
import { createHash } from "node:crypto";
import { newId, sql } from "./db";

export function clip(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export async function clientBucket(prefix: string): Promise<string> {
  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  return `${prefix}:${createHash("sha256").update(ip).digest("hex").slice(0, 24)}`;
}

export async function assertRateLimit(bucket: string, limit: number, windowMinutes = 10): Promise<void> {
  const recent = await sql<{ count: string }>(
    `select count(*)::text as count from form_attempts
     where bucket = $1 and created_at > now() - make_interval(mins => $2)`,
    [bucket, windowMinutes],
  );
  if (Number(recent[0]?.count ?? 0) >= limit) {
    throw new Error("Too many requests. Try again later.");
  }
  await sql("insert into form_attempts (id, bucket) values ($1,$2)", [newId("frm"), bucket]);
}
