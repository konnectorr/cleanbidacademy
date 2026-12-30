import Link from "next/link";
import { startExamAction } from "@/app/actions";
import { getSessionUser, userProducts } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function ExamsPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const products = await userProducts(user.id);
  const attempts = await sql<{ id: string; course_id: string; status: string; total_score: number | null }>(
    "select id, course_id, status, total_score from exam_attempts where user_id = $1 order by started_at desc",
    [user.id],
  );
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Exams</h1>
      <p className="mt-2 text-sm text-slate-600">Open book. 100 marks. 70 to pass. Two retries after the first sitting. Written answers wait for an instructor.</p>
      <div className="mt-4 flex gap-3">
        {products.includes("essentials") || products.includes("professional") ? (
          <form action={startExamAction}><input type="hidden" name="courseId" value="essentials" /><button className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">Start Essentials exam</button></form>
        ) : null}
        {products.includes("professional") ? (
          <form action={startExamAction}><input type="hidden" name="courseId" value="professional" /><button className="rounded-lg bg-navy px-3 py-2 text-sm font-semibold text-white">Start Professional exam</button></form>
        ) : null}
      </div>
      <ul className="mt-6 space-y-2">
        {attempts.map((attempt) => (
          <li key={attempt.id}><Link className="text-brand" href={`/dashboard/exams/${attempt.id}`}>{attempt.course_id} · {attempt.status} {attempt.total_score ?? ""}</Link></li>
        ))}
      </ul>
    </main>
  );
}
