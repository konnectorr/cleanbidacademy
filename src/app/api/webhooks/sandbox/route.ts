import { handleProviderWebhook } from "@/lib/commerce";
import { ensureReady } from "@/lib/db";

export async function POST(request: Request) {
  await ensureReady();
  const body = (await request.json()) as { id?: string; type?: string; orderId?: string };
  if (!body.id || !body.type) return Response.json({ error: "id and type required" }, { status: 400 });
  const result = await handleProviderWebhook({ id: body.id, type: body.type, orderId: body.orderId });
  return Response.json(result);
}
