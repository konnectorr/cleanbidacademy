import { notFound } from "next/navigation";
import { gradeWrittenAction, refundAction, revokeCertificateAction } from "@/app/actions";
import { sql } from "@/lib/db";

const SECTIONS = new Set(["students","courses","lessons","exams","submissions","certificates","orders","refunds","coupons","promotions","leads","emails","blog","resources","applications","analytics","support","settings","audit"]);

export default async function AdminSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!SECTIONS.has(section)) notFound();

  if (section === "submissions") {
    const rows = await sql<{ id: string; course_id: string; auto_score: number; email: string }>(
      `select a.id, a.course_id, a.auto_score, u.email from exam_attempts a join users u on u.id = a.user_id where a.status = 'awaiting_review'`,
    );
    const details = [];
    for (const row of rows) {
      const written = await sql<{ question_id: string; prompt: string; written_text: string; marks: number; rubric: string | null }>(
        `select a.question_id, q.prompt, a.written_text, q.marks, q.rubric from exam_answers a join exam_questions q on q.id = a.question_id where a.attempt_id = $1 and q.kind = 'written'`,
        [row.id],
      );
      details.push({ ...row, written });
    }
    return (
      <main>
        <h1 className="text-3xl font-bold text-navy">Written exam grading</h1>
        {details.length === 0 ? <p className="mt-3">No submissions waiting.</p> : null}
        {details.map((row) => (
          <form key={row.id} action={gradeWrittenAction} className="mt-4 rounded-xl border bg-white p-4">
            <input type="hidden" name="attemptId" value={row.id} />
            <p className="font-semibold">{row.email} · {row.course_id} · auto {row.auto_score}</p>
            {row.written.map((item) => (
              <label key={item.question_id} className="mt-3 block text-sm">
                {item.prompt}
                {item.rubric ? <p className="my-2 whitespace-pre-wrap text-slate-600">Rubric: {item.rubric}</p> : null}
                <p className="my-2 whitespace-pre-wrap text-slate-700">{item.written_text}</p>
                <input name={`marks_${item.question_id}`} type="number" min={0} max={item.marks} defaultValue={0} className="rounded border px-2 py-1" /> / {item.marks}
              </label>
            ))}
            <button className="mt-3 rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white" type="submit">Save grade</button>
          </form>
        ))}
      </main>
    );
  }

  if (section === "certificates") {
    const rows = await sql<{ public_id: string; display_name: string; status: string }>("select public_id, display_name, status from certificates order by issued_at desc");
    return (
      <main>
        <h1 className="text-3xl font-bold text-navy">Certificates</h1>
        <ul className="mt-4 space-y-3">
          {rows.map((row) => (
            <li key={row.public_id} className="rounded-lg border bg-white p-3">
              {row.display_name} · {row.public_id} · {row.status}
              {row.status === "valid" ? (
                <form action={revokeCertificateAction} className="mt-2 flex gap-2">
                  <input type="hidden" name="publicId" value={row.public_id} />
                  <input name="reason" placeholder="Reason" className="rounded border px-2 py-1 text-sm" />
                  <button className="text-sm font-semibold text-brand" type="submit">Revoke</button>
                </form>
              ) : null}
            </li>
          ))}
        </ul>
      </main>
    );
  }

  if (section === "refunds" || section === "orders") {
    const rows = await sql<{ id: string; email: string; status: string; total_cents: number }>("select id, email, status, total_cents from orders order by created_at desc");
    return (
      <main>
        <h1 className="text-3xl font-bold text-navy">{section === "refunds" ? "Refunds" : "Orders"}</h1>
        <ul className="mt-4 space-y-3">
          {rows.map((row) => (
            <li key={row.id} className="rounded-lg border bg-white p-3 text-sm">
              {row.id} · {row.email} · {row.status} · ${(row.total_cents / 100).toFixed(2)}
              {section === "refunds" && row.status === "paid" ? (
                <form action={refundAction} className="mt-2 flex gap-2">
                  <input type="hidden" name="orderId" value={row.id} />
                  <input type="hidden" name="amountCents" value={row.total_cents} />
                  <input name="reason" defaultValue="Customer request" className="rounded border px-2 py-1" />
                  <button className="font-semibold text-brand" type="submit">Refund in sandbox</button>
                </form>
              ) : null}
            </li>
          ))}
        </ul>
      </main>
    );
  }

  const queries: Record<string, string> = {
    students: "select email, display_name, role, created_at from users order by created_at desc",
    courses: "select id, title, price_cents, billing from courses order by sort_order",
    lessons: "select id, title, access_tier, module_id from lessons order by module_id, sort_order",
    exams: "select id, course_id, status, total_score from exam_attempts order by started_at desc",
    coupons: "select code, percent_off, amount_off_cents, active, redemption_count from coupons",
    promotions: "select id, title, active from promotions",
    leads: "select email, source, consent, created_at from leads order by created_at desc",
    emails: "select sequence, template, to_email, subject, status, created_at from email_log order by created_at desc",
    blog: "select slug, title, published from blog_posts order by published_at desc",
    resources: "select slug, title, tier, legal_draft from resources order by title",
    applications: "select kind, name, email, status, created_at from applications order by created_at desc",
    support: "select email, subject, status, created_at from support_tickets order by created_at desc",
    settings: "select key, value from settings",
    audit: "select action, entity, entity_id, created_at from audit_logs order by created_at desc",
    analytics: "select status, count(*)::text as count from orders group by status",
  };
  const rows = await sql<Record<string, unknown>>(queries[section]);
  return (
    <main>
      <h1 className="text-3xl font-bold capitalize text-navy">{section}</h1>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
        <table className="min-w-full text-left text-sm">
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t">
                {Object.values(row).map((value, j) => <td key={j} className="px-3 py-2">{String(value ?? "")}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="p-4 text-sm text-slate-600">No records yet.</p> : null}
      </div>
    </main>
  );
}
