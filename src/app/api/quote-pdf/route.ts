import { buildQuotePdf } from "@/lib/certificate-pdf";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    businessName?: string;
    clientName?: string;
    lines?: { label: string; amount: string }[];
    total?: string;
    notes?: string;
  };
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
