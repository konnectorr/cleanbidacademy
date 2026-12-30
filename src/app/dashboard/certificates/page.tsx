import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function CertificatesPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const rows = await sql<{ public_id: string; course_title: string; status: string }>(
    "select public_id, course_title, status from certificates where user_id = $1 order by issued_at desc",
    [user.id],
  );
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Certificates</h1>
      {rows.length === 0 ? <p className="mt-3">No certificate yet. A certificate is issued only after the exam is fully graded and passed.</p> : null}
      <ul className="mt-4 space-y-2">
        {rows.map((row) => (
          <li key={row.public_id} className="rounded-lg border bg-white px-3 py-2">
            {row.course_title} · {row.public_id} · {row.status}{" "}
            {row.status === "valid" ? <a className="text-brand" href={`/api/certificates/${row.public_id}`}>Download PDF</a> : null}
          </li>
        ))}
      </ul>
    </main>
  );
}
