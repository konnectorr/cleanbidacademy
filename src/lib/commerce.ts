import { productById } from "@/content/catalog";
import { newId, sql } from "./db";
import { brandedEmail, sendSandboxEmail } from "./email";
import { hashToken, randomToken } from "./password";
import { processWebhookIdempotent } from "./webhook";

export type CheckoutLine = { productId: string; quantity?: number };

export async function priceCart(input: {
  items: CheckoutLine[];
  couponCode?: string;
}): Promise<{
  lines: { productId: string; title: string; unitCents: number; quantity: number }[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string | null;
}> {
  const lines = input.items.map((item) => {
    const product = productById(item.productId);
    if (!product) throw new Error("Unknown product");
    return {
      productId: product.id,
      title: product.title,
      unitCents: product.priceCents,
      quantity: item.quantity ?? 1,
    };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.unitCents * line.quantity, 0);
  let discount = 0;
  let couponCode: string | null = null;
  if (input.couponCode) {
    const rows = await sql<{
      code: string;
      percent_off: number | null;
      amount_off_cents: number | null;
      active: boolean;
      expires_at: string | null;
      max_redemptions: number | null;
      redemption_count: number;
    }>("select * from coupons where code = $1", [input.couponCode.trim().toUpperCase()]);
    const coupon = rows[0];
    if (!coupon || !coupon.active) throw new Error("That coupon is not valid.");
    if (coupon.expires_at && new Date(coupon.expires_at).getTime() < Date.now()) {
      throw new Error("That coupon has expired.");
    }
    if (coupon.max_redemptions != null && coupon.redemption_count >= coupon.max_redemptions) {
      throw new Error("That coupon has reached its redemption limit.");
    }
    discount = coupon.percent_off
      ? Math.round(subtotal * (coupon.percent_off / 100))
      : coupon.amount_off_cents ?? 0;
    discount = Math.min(discount, subtotal);
    couponCode = coupon.code;
  }
  return { lines, subtotal, discount, total: subtotal - discount, couponCode };
}

export async function createPendingOrder(input: {
  userId?: string | null;
  email: string;
  items: CheckoutLine[];
  couponCode?: string;
  provider: string;
}): Promise<{ orderId: string; total: number; checkoutToken: string }> {
  const priced = await priceCart({ items: input.items, couponCode: input.couponCode });
  const orderId = newId("ord");
  const checkoutToken = randomToken();
  await sql(
    `insert into orders (id, user_id, email, status, subtotal_cents, discount_cents, total_cents, coupon_code, provider, checkout_token_hash)
     values ($1,$2,$3,'pending',$4,$5,$6,$7,$8,$9)`,
    [
      orderId,
      input.userId ?? null,
      input.email.toLowerCase(),
      priced.subtotal,
      priced.discount,
      priced.total,
      priced.couponCode,
      input.provider,
      hashToken(checkoutToken),
    ],
  );
  for (const line of priced.lines) {
    await sql(
      `insert into order_items (id, order_id, product_id, title, unit_cents, quantity)
       values ($1,$2,$3,$4,$5,$6)`,
      [newId("itm"), orderId, line.productId, line.title, line.unitCents, line.quantity],
    );
  }
  return { orderId, total: priced.total, checkoutToken };
}

export async function orderMatchesCheckoutToken(orderId: string, token: string): Promise<boolean> {
  if (!orderId || !token) return false;
  const rows = await sql<{ id: string }>(
    "select id from orders where id = $1 and checkout_token_hash = $2",
    [orderId, hashToken(token)],
  );
  return rows.length > 0;
}

export async function fulfillPaidOrder(orderId: string, providerRef?: string): Promise<void> {
  const orders = await sql<{
    id: string;
    user_id: string | null;
    email: string;
    status: string;
    coupon_code: string | null;
    total_cents: number;
  }>("select id, user_id, email, status, coupon_code, total_cents from orders where id = $1", [orderId]);
  const order = orders[0];
  if (!order) throw new Error("Order not found");
  if (order.status === "paid") return;
  await sql("update orders set status = 'paid', paid_at = now(), provider_ref = $2 where id = $1", [
    orderId,
    providerRef ?? null,
  ]);
  if (order.coupon_code) {
    await sql("update coupons set redemption_count = redemption_count + 1 where code = $1", [order.coupon_code]);
  }
  const items = await sql<{ product_id: string }>("select product_id from order_items where order_id = $1", [orderId]);
  let userId = order.user_id;
  if (!userId) {
    const users = await sql<{ id: string }>("select id from users where email = $1", [order.email]);
    userId = users[0]?.id ?? null;
    if (userId) await sql("update orders set user_id = $2 where id = $1 and user_id is null", [orderId, userId]);
  }
  if (userId) {
    for (const item of items) {
      await sql(
        `insert into enrollments (id, user_id, product_id, status, source_order_id)
         values ($1,$2,$3,'active',$4)
         on conflict (user_id, product_id) do update set status = 'active', source_order_id = excluded.source_order_id`,
        [newId("enr"), userId, item.product_id, orderId],
      );
      if (item.product_id === "professional") {
        await sql(
          `insert into enrollments (id, user_id, product_id, status, source_order_id)
           values ($1,$2,'essentials','active',$3)
           on conflict (user_id, product_id) do update set status = 'active'`,
          [newId("enr"), userId, orderId],
        );
      }
    }
  }
  await sendSandboxEmail({
    sequence: "B",
    template: "purchase_receipt",
    to: order.email,
    body: brandedEmail("Payment received", [
      `Order ${orderId} is paid.`,
      `Total: $${(order.total_cents / 100).toFixed(2)}.`,
      "This checkout ran in test or sandbox mode. No live card charge was made by CleanBid.",
    ]),
  });
  await sendSandboxEmail({
    sequence: "C",
    template: "enrollment_open",
    to: order.email,
    body: brandedEmail("Course access", [
      "Your purchased access is open on the account that matches this email.",
      "Sign in and open your dashboard to start the next lesson.",
    ]),
  });
}

export async function markOrderFailed(orderId: string): Promise<void> {
  await sql("update orders set status = 'failed' where id = $1 and status = 'pending'", [orderId]);
}

export async function refundOrder(orderId: string, amountCents: number, reason: string, actorId?: string): Promise<void> {
  const orders = await sql<{ total_cents: number; status: string; user_id: string | null; email: string }>(
    "select total_cents, status, user_id, email from orders where id = $1",
    [orderId],
  );
  const order = orders[0];
  if (!order || order.status !== "paid") throw new Error("Only paid orders can be refunded.");
  if (amountCents <= 0 || amountCents > order.total_cents) throw new Error("Refund amount is invalid.");
  await sql("insert into refunds (id, order_id, amount_cents, reason, created_by) values ($1,$2,$3,$4,$5)", [
    newId("ref"),
    orderId,
    amountCents,
    reason,
    actorId ?? null,
  ]);
  const status = amountCents === order.total_cents ? "refunded" : "partially_refunded";
  await sql("update orders set status = $2 where id = $1", [orderId, status]);
  if (status === "refunded" && order.user_id) {
    await sql(
      `update enrollments set status = 'revoked'
       where user_id = $1 and source_order_id = $2 and product_id <> 'starter'`,
      [order.user_id, orderId],
    );
  }
  await sendSandboxEmail({
    sequence: "F",
    template: "refund_processed",
    to: order.email,
    body: brandedEmail("Refund processed", [
      `A sandbox refund of $${(amountCents / 100).toFixed(2)} was recorded for order ${orderId}.`,
      reason,
    ]),
  });
}

export async function handleProviderWebhook(event: {
  id: string;
  type: string;
  orderId?: string;
  providerRef?: string;
}): Promise<{ duplicate: boolean }> {
  return processWebhookIdempotent(
    {
      has: async (id) => {
        const rows = await sql("select id from webhook_events where id = $1", [id]);
        return rows.length > 0;
      },
      record: async (id, type) => {
        await sql("insert into webhook_events (id, provider, event_type) values ($1,'sandbox',$2)", [id, type]);
      },
    },
    event,
    async () => {
      if (event.type === "checkout.completed" && event.orderId) {
        await fulfillPaidOrder(event.orderId, event.providerRef);
      }
      if (event.type === "checkout.failed" && event.orderId) {
        await markOrderFailed(event.orderId);
      }
    },
  );
}

export function stripeConfigured(): boolean {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  return key.startsWith("sk_test_");
}
