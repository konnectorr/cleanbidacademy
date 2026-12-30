import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function ProgressPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const rows = await sql<{ title: string; completed: boolean; bookmarked: boolean }>(
    `select l.title, p.completed, p.bookmarked from lesson_progress p join lessons l on l.id = p.lesson_id where p.user_id = $1 order by p.last_viewed_at desc`,
    [user.id],
  );
  const done = rows.filter((r) => r.completed).length;
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Progress</h1>
      <p className="mt-2">{done} lessons marked complete.</p>
      <ul className="mt-4 space-y-2 text-sm">
        {rows.map((row) => <li key={row.title}>{row.title} {row.completed ? "· complete" : ""} {row.bookmarked ? "· bookmarked" : ""}</li>)}
      </ul>
    </main>
  );
}
