import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { canAccessPremiumResource } from "@/lib/access";
import { getSessionUser, userProducts } from "@/lib/auth";
import { ensureReady, sql } from "@/lib/db";

export const metadata = { title: "Resources" };

export default async function ResourcesPage() {
  await ensureReady();
  const user = await getSessionUser();
  const products = user ? await userProducts(user.id) : [];
  const premium = canAccessPremiumResource(products);
  const rows = await sql<{ slug: string; title: string; description: string; tier: string; legal_draft: boolean }>(
    "select slug, title, description, tier, legal_draft from resources order by tier, title",
  );
  return (
    <main>
      <PageIntro title="Resource library" lede="Free files are open. Premium files need a course or toolkit purchase. Legal templates are drafts." />
      <div className="mx-auto grid max-w-4xl gap-4 px-4 pb-16">
        {rows.map((row) => (
          <article key={row.slug} className="rounded-2xl border bg-white p-5">
            <p className="text-xs font-semibold uppercase text-brand">{row.tier}{row.legal_draft ? " · draft for professional review" : ""}</p>
            <h2 className="mt-1 text-xl font-semibold text-navy">{row.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{row.description}</p>
            {row.tier === "free" || premium ? (
              <Link className="mt-3 inline-block font-semibold text-brand" href={`/resources/${row.slug}`}>Open</Link>
            ) : (
              <p className="mt-3 text-sm text-slate-500">Premium. Enroll or buy the toolkit to download.</p>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
