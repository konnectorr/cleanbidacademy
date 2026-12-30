import Link from "next/link";
import { getSessionUser, userProducts } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const products = await userProducts(user.id);
  const last = await sql<{ slug: string; title: string }>(
    `select l.slug, l.title from lesson_progress p join lessons l on l.id = p.lesson_id
     where p.user_id = $1 order by p.last_viewed_at desc limit 1`,
    [user.id],
  );
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Dashboard</h1>
      <p className="mt-2 text-slate-600">Access: {products.join(", ") || "none"}</p>
      {last[0] ? (
        <p className="mt-4"><Link className="font-semibold text-brand" href={`/dashboard/lessons/${last[0].slug}`}>Resume {last[0].title}</Link></p>
      ) : (
        <p className="mt-4"><Link className="font-semibold text-brand" href="/dashboard/lessons">Start a lesson</Link></p>
      )}
    </main>
  );
}
