import { canAccessPremiumResource } from "@/lib/access";
import { getSessionUser, userProducts } from "@/lib/auth";
import { ensureReady, sql } from "@/lib/db";
import { buildResourceDownload } from "@/lib/resource-files";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  await ensureReady();
  const rows = await sql<{
    title: string;
    body: string;
    tier: string;
    filename: string;
    format: string;
    legal_draft: boolean;
  }>("select title, body, tier, filename, format, legal_draft from resources where slug = $1", [slug]);
  const resource = rows[0];
  if (!resource) return new Response("Not found", { status: 404 });
  if (resource.tier === "premium") {
    const user = await getSessionUser();
    const products = user ? await userProducts(user.id) : [];
    if (!canAccessPremiumResource(products)) return new Response("Forbidden", { status: 403 });
  }
  const file = await buildResourceDownload({
    slug,
    title: resource.title,
    format: resource.format,
    filename: resource.filename,
    body: resource.body ?? "",
    legalDraft: resource.legal_draft,
  });
  return new Response(new Uint8Array(file.bytes), {
    headers: {
      "content-type": file.contentType,
      "content-disposition": `attachment; filename=${file.filename}`,
    },
  });
}
