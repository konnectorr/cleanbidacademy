export type WebhookStore = {
  has(eventId: string): Promise<boolean>;
  record(eventId: string, eventType: string): Promise<void>;
};

export async function processWebhookIdempotent(
  store: WebhookStore,
  event: { id: string; type: string },
  handler: () => Promise<void>,
): Promise<{ duplicate: boolean }> {
  if (!event.id) throw new Error("webhook event id is required");
  if (await store.has(event.id)) return { duplicate: true };
  await handler();
  await store.record(event.id, event.type);
  return { duplicate: false };
}
