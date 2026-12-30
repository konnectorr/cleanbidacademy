import { sandboxPayAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";
import { ensureReady, sql } from "@/lib/db";

export default async function SandboxCheckout({ searchParams }: { searchParams: Promise<{ order?: string; failed?: string }> }) {
  const { order, failed } = await searchParams;
  await ensureReady();
  const rows = order ? await sql<{ id: string; total_cents: number; status: string; email: string }>("select id, total_cents, status, email from orders where id = $1", [order]) : [];
  const current = rows[0];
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
