import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";
export default async function Page() {
  const user = await getSessionUser();
  if (!user) return null;
  const saves = await sql<{ tool_slug: string; created_at: string }>("select tool_slug, created_at from tool_saves where user_id = $1 order by created_at desc", [user.id]);
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Saved tools</h1>
      <p className="mt-2"><Link className="text-brand" href="/tools">Open calculators</Link></p>
      <ul className="mt-4 text-sm">{saves.map((row) => <li key={row.created_at}>{row.tool_slug}</li>)}</ul>
    </main>
  );
}
