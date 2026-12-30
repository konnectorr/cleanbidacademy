import { headers } from "next/headers";
import { createHash } from "node:crypto";
import { ensureReady, newId, sql } from "@/lib/db";
import { PageIntro } from "@/components/ui";

export const metadata = { title: "Verify a certificate" };

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  await ensureReady();
  let result: { status: string; display_name: string; course_title: string; issued_at: string; public_id: string } | null = null;
  let message = "Enter a certificate ID. CleanBid does not publish a list of certificates.";
  if (id) {
    const headerList = await headers();
    const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const ipHash = createHash("sha256").update(ip).digest("hex");
    const recent = await sql<{ count: string }>(
      "select count(*)::text as count from verify_attempts where ip_hash = $1 and created_at > now() - interval '10 minutes'",
      [ipHash],
    );
    if (Number(recent[0]?.count ?? 0) > 20) {
      message = "Too many verification attempts. Try again later.";
    } else {
      await sql("insert into verify_attempts (id, ip_hash) values ($1,$2)", [newId("ver"), ipHash]);
      const rows = await sql<{ status: string; display_name: string; course_title: string; issued_at: string; public_id: string }>(
        "select status, display_name, course_title, issued_at, public_id from certificates where public_id = $1",
        [id.trim().toUpperCase()],
      );
      result = rows[0] ?? null;
      message = result ? (result.status === "valid" ? "This certificate is valid." : "This certificate was revoked.") : "No certificate matches that ID.";
    }
  }
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <PageIntro title="Verify a certificate" lede="Look up one certificate ID. Bulk listing is not available." />
      <form className="rounded-2xl border bg-white p-6">
        <label className="block text-sm font-medium">Certificate ID<input name="id" defaultValue={id} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <button className="mt-3 rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Verify</button>
      </form>
      <div className="mt-6 rounded-xl bg-soft p-4">
        <p className="font-semibold text-navy">{message}</p>
        {result ? (
          <dl className="mt-3 text-sm">
            <div>Name: {result.display_name}</div>
            <div>Course: {result.course_title}</div>
            <div>Issued: {new Date(result.issued_at).toISOString().slice(0, 10)}</div>
            <div>Status: {result.status}</div>
          </dl>
        ) : null}
      </div>
    </main>
  );
}
