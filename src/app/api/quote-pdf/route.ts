import { buildQuotePdf } from "@/lib/certificate-pdf";
import { ensureReady } from "@/lib/db";
import { assertRateLimit, clientBucket } from "@/lib/rate-limit";

export async function POST(request: Request) {
  await ensureReady();
  await assertRateLimit(await clientBucket("quote"), 20);
  const raw = await request.text();
  if (raw.length > 4000) return new Response("Payload too large", { status: 413 });
  let body: {
    businessName?: string;
    clientName?: string;
    lines?: { label: string; amount: string }[];
    total?: string;
    notes?: string;
  };
  try {
    body = JSON.parse(raw) as typeof body;
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }
  const pdf = await buildQuotePdf({
    businessName: String(body.businessName ?? "").slice(0, 80),
    clientName: String(body.clientName ?? "").slice(0, 80),
    lines: (body.lines ?? []).slice(0, 20).map((line) => ({
      label: String(line.label).slice(0, 120),
      amount: String(line.amount).slice(0, 40),
    })),
    total: String(body.total ?? "").slice(0, 40),
    notes: String(body.notes ?? "").slice(0, 400),
  });
  return new Response(Buffer.from(pdf), {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": "attachment; filename=cleanbid-quote.pdf",
    },
  });
}
