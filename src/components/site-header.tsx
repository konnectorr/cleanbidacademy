import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { isStaff } from "@/lib/access";

const NAV = [
  { href: "/courses", label: "Courses" },
  { href: "/tools", label: "Tools" },
  { href: "/resources", label: "Resources" },
  { href: "/blog", label: "Blog" },
  { href: "/certification", label: "Certification" },
  { href: "/course-quiz", label: "Quiz" },
];

export async function SiteHeader() {
  const user = await getSessionUser();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="bg-navy px-4 py-2 text-center text-sm text-white">
        Written courses for cleaning-business owners. Certificates of completion are not government licenses.
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-navy">
          <img src="/brand/icon.svg" alt="" width={36} height={36} />
          CleanBid
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-4 text-sm font-medium text-slate-700 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              {isStaff(user.role) ? (
                <Link href="/admin" className="text-sm font-semibold text-navy">
                  Admin
                </Link>
              ) : null}
              <Link href="/dashboard" className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-navy">
                Log in
              </Link>
              <Link href="/enroll" className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
                Enroll
              </Link>
            </>
          )}
        </div>
      </div>
      <nav aria-label="Mobile" className="flex gap-3 overflow-x-auto border-t border-slate-100 px-4 py-2 text-sm lg:hidden">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap text-slate-700">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
