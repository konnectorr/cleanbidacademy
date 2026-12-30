import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";
export default async function Page() {
  const user = await getSessionUser();
  if (!user) return null;
  const orders = await sql<{ id: string; status: string; total_cents: number }>("select id, status, total_cents from orders where user_id = $1 or email = $2 order by created_at desc", [user.id, user.email]);
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Orders</h1>
      <ul className="mt-4 space-y-2 text-sm">{orders.map((order) => <li key={order.id}>{order.id} · {order.status} · ${(order.total_cents / 100).toFixed(2)}</li>)}</ul>
    </main>
  );
}
