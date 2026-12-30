import Link from "next/link";
import { redirect } from "next/navigation";
import { isStaff } from "@/lib/access";
import { getSessionUser } from "@/lib/auth";

const LINKS = ["students","courses","lessons","exams","submissions","certificates","orders","refunds","coupons","promotions","leads","emails","blog","resources","applications","analytics","support","settings","audit"];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!isStaff(user.role)) redirect("/dashboard");
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[220px_1fr]">
      <aside className="rounded-2xl border bg-white p-4 text-sm">
        <p className="font-semibold text-navy">Admin</p>
        <Link href="/admin" className="mt-2 block">Overview</Link>
        {LINKS.map((item) => <Link key={item} href={`/admin/${item}`} className="mt-1 block capitalize">{item}</Link>)}
      </aside>
      <div>{children}</div>
    </div>
  );
}
