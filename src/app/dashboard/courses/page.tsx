import Link from "next/link";
import { getSessionUser, userProducts } from "@/lib/auth";

export default async function DashboardCourses() {
  const user = await getSessionUser();
  if (!user) return null;
  const products = await userProducts(user.id);
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Your courses</h1>
      <ul className="mt-4 space-y-2">
        {products.map((id) => <li key={id} className="rounded-lg border bg-white px-3 py-2">{id}</li>)}
      </ul>
      <Link href="/dashboard/lessons" className="mt-4 inline-block font-semibold text-brand">Open lessons</Link>
    </main>
  );
}
