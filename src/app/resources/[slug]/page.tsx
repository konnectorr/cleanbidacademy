import { notFound } from "next/navigation";
import { canAccessPremiumResource } from "@/lib/access";
import { getSessionUser, userProducts } from "@/lib/auth";
import { ensureReady, sql } from "@/lib/db";
import { markdownish } from "@/lib/markdownish";

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await ensureReady();
  const rows = await sql<{ title: string; body: string; tier: string; legal_draft: boolean; filename: string }>(
    "select title, body, tier, legal_draft, filename from resources where slug = $1",
    [slug],
  );
  const resource = rows[0];
  if (!resource) notFound();
  const user = await getSessionUser();
  const products = user ? await userProducts(user.id) : [];
  if (resource.tier === "premium" && !canAccessPremiumResource(products)) {
    return <main className="mx-auto max-w-3xl px-4 py-12"><h1 className="text-3xl font-bold text-navy">Premium resource</h1><p className="mt-3">Sign in with course or toolkit access to open this file.</p></main>;
  }
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-navy">{resource.title}</h1>
      {resource.legal_draft ? <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm">DRAFT — requires professional review before use.</p> : null}
      <article className="prose-clean mt-6" dangerouslySetInnerHTML={{ __html: markdownish(resource.body.replace(/^# .+\n+/, "")) }} />
      <a className="mt-4 inline-block font-semibold text-brand" href={`/api/resources/${slug}`}>Download {resource.filename}</a>
    </main>
  );
}
