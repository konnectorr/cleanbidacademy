import { timingSafeEqual } from "node:crypto";
import { handleProviderWebhook } from "@/lib/commerce";
import { ensureReady } from "@/lib/db";

function authorized(request: Request): boolean {
  const expected = process.env.CLEANBID_WEBHOOK_SECRET?.trim() ?? "";
  const provided = request.headers.get("x-cleanbid-webhook-secret")?.trim() ?? "";
  if (!expected || !provided) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(provided);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (!authorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureReady();
  const raw = await request.text();
  if (raw.length > 4000) return Response.json({ error: "Payload too large" }, { status: 413 });
  let body: { id?: string; type?: string; orderId?: string };
  try {
    body = JSON.parse(raw) as { id?: string; type?: string; orderId?: string };
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!body.id || !body.type) return Response.json({ error: "id and type required" }, { status: 400 });
  const result = await handleProviderWebhook({
    id: String(body.id).slice(0, 120),
    type: String(body.type).slice(0, 80),
    orderId: body.orderId ? String(body.orderId).slice(0, 80) : undefined,
  });
  return Response.json(result);
}
