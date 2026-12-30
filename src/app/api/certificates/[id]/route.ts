import { getSessionUser } from "@/lib/auth";
import { buildCertificatePdf } from "@/lib/certificate-pdf";
import { sql } from "@/lib/db";
import { isStaff } from "@/lib/access";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return new Response("Sign in required", { status: 401 });
  const { id } = await context.params;
  const rows = await sql<{ user_id: string; display_name: string; course_title: string; issued_at: string; public_id: string; status: string }>(
    "select user_id, display_name, course_title, issued_at, public_id, status from certificates where public_id = $1",
    [id.toUpperCase()],
  );
  const cert = rows[0];
  if (!cert || cert.status !== "valid") return new Response("Not found", { status: 404 });
  if (cert.user_id !== user.id && !isStaff(user.role)) return new Response("Forbidden", { status: 403 });
  const origin = new URL(request.url).origin;
  const pdf = await buildCertificatePdf({
    displayName: cert.display_name,
    courseTitle: cert.course_title,
    issuedAt: new Date(cert.issued_at).toISOString().slice(0, 10),
    publicId: cert.public_id,
    verifyUrl: `${origin}/verify?id=${cert.public_id}`,
  });
  return new Response(Buffer.from(pdf), {
    headers: { "content-type": "application/pdf", "content-disposition": `attachment; filename=${cert.public_id}.pdf` },
  });
}
