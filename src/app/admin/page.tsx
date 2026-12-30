import { sql } from "@/lib/db";
import { ensureReady } from "@/lib/db";

export default async function AdminHome() {
  await ensureReady();
  const students = await sql<{ count: string }>("select count(*)::text as count from users where role = 'student'");
  const orders = await sql<{ count: string }>("select count(*)::text as count from orders where status = 'paid'");
  const pending = await sql<{ count: string }>("select count(*)::text as count from exam_attempts where status = 'awaiting_review'");
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Control center</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-4">Students: {students[0]?.count}</div>
        <div className="rounded-xl border bg-white p-4">Paid orders: {orders[0]?.count}</div>
        <div className="rounded-xl border bg-white p-4">Exams awaiting review: {pending[0]?.count}</div>
      </div>
    </main>
  );
}
