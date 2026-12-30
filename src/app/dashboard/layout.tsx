import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction } from "@/app/actions";
import { getSessionUser } from "@/lib/auth";

const LINKS = [
  ["/dashboard", "Overview"],
  ["/dashboard/courses", "Courses"],
  ["/dashboard/lessons", "Lessons"],
  ["/dashboard/progress", "Progress"],
  ["/dashboard/resources", "Resources"],
  ["/dashboard/exams", "Exams"],
  ["/dashboard/certificates", "Certificates"],
  ["/dashboard/tools", "Tools"],
  ["/dashboard/orders", "Orders"],
  ["/dashboard/profile", "Profile"],
  ["/dashboard/support", "Support"],
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[220px_1fr]">
      <aside className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="font-semibold text-navy">{user.displayName}</p>
        <p className="text-xs text-slate-500">{user.role}</p>
        <nav className="mt-4 space-y-1 text-sm">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="block rounded-lg px-2 py-1 hover:bg-soft">{label}</Link>
          ))}
        </nav>
        <form action={logoutAction} className="mt-4">
          <button className="text-sm font-semibold text-brand" type="submit">Log out</button>
        </form>
      </aside>
      <div>{children}</div>
    </div>
  );
}
