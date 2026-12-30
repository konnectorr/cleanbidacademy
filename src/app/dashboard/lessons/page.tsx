import Link from "next/link";
import { canAccessLesson } from "@/lib/access";
import { getSessionUser, userProducts } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function LessonsIndex({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await getSessionUser();
  if (!user) return null;
  const { q } = await searchParams;
  const products = await userProducts(user.id);
  const lessons = await sql<{ id: string; slug: string; title: string; access_tier: "starter" | "essentials" | "professional"; module_id: string }>(
    "select id, slug, title, access_tier, module_id from lessons order by module_id, sort_order",
  );
  const filtered = lessons.filter((lesson) => !q || lesson.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Lessons</h1>
      <form className="mt-4">
        <input name="q" defaultValue={q} placeholder="Search lessons" className="w-full rounded-lg border px-3 py-2" />
      </form>
      <ul className="mt-4 space-y-2">
        {filtered.map((lesson) => {
          const open = canAccessLesson(products, lesson.access_tier);
          return (
            <li key={lesson.id} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              {open ? <Link href={`/dashboard/lessons/${lesson.slug}`}>{lesson.title}</Link> : <span className="text-slate-500">{lesson.title} — locked</span>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
