import { canAccessPremiumResource } from "@/lib/access";
import { getSessionUser, userProducts } from "@/lib/auth";
import { ensureReady, sql } from "@/lib/db";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  await ensureReady();
  const rows = await sql<{ title: string; body: string; tier: string; filename: string; format: string }>(
    "select title, body, tier, filename, format from resources where slug = $1",
    [slug],
  );
  const resource = rows[0];
  if (!resource) return new Response("Not found", { status: 404 });
  if (resource.tier === "premium") {
    const user = await getSessionUser();
    const products = user ? await userProducts(user.id) : [];
    if (!canAccessPremiumResource(products)) return new Response("Forbidden", { status: 403 });
  }
  const type = resource.format === "csv" ? "text/csv" : "text/markdown";
  return new Response(resource.body ?? "", {
    headers: { "content-type": `${type}; charset=utf-8`, "content-disposition": `attachment; filename=${resource.filename}` },
  });
}
