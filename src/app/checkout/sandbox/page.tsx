import { cookies } from "next/headers";
import { sandboxPayAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { orderMatchesCheckoutToken } from "@/lib/commerce";
import { ensureReady, sql } from "@/lib/db";

export default async function SandboxCheckout({ searchParams }: { searchParams: Promise<{ order?: string; failed?: string }> }) {
  const { order, failed } = await searchParams;
  await ensureReady();
  const user = await getSessionUser();
  const jar = await cookies();
  const token = jar.get("cb_checkout")?.value ?? "";
  const allowed = order ? await orderMatchesCheckoutToken(order, token) : false;
  const rows = allowed && order
    ? await sql<{ id: string; total_cents: number; status: string; email: string; user_id: string | null }>(
        "select id, total_cents, status, email, user_id from orders where id = $1",
        [order],
      )
    : [];
  const current = rows[0] && (!rows[0].user_id || rows[0].user_id === user?.id) ? rows[0] : undefined;
  return (
    <main className="mx-auto max-w-lg px-4 pb-16">
      <PageIntro title="Sandbox payment" lede="No card is collected. Choose a test outcome." />
      {!current ? <p>Order not found.</p> : (
        <div className="rounded-2xl border bg-white p-6">
          <p>Order {current.id}</p>
          <p>Total ${(current.total_cents / 100).toFixed(2)}</p>
          <p>Status {current.status}</p>
          {failed ? <p className="mt-2 text-sm text-red-700">The simulated payment failed. You can try again.</p> : null}
          <form action={sandboxPayAction} className="mt-4 flex gap-3">
            <input type="hidden" name="orderId" value={current.id} />
            <button name="outcome" value="pay" className="rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Simulate successful payment</button>
            <button name="outcome" value="fail" className="rounded-lg border px-4 py-2 font-semibold" type="submit">Simulate failure</button>
          </form>
        </div>
      )}
    </main>
  );
}
