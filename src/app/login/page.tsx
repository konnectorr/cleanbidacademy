import Link from "next/link";
import { loginAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-16">
      <PageIntro title="Log in" lede="Use your CleanBid account. Staging demo accounts are listed on the operations notes for testers." />
      <form action={loginAction} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
        <label className="block text-sm font-medium">Email<input required name="email" type="email" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="block text-sm font-medium">Password<input required name="password" type="password" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <button className="w-full rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Log in</button>
      </form>
      <p className="mt-4 text-sm">No account? <Link className="text-brand" href="/register">Register</Link></p>
      <div className="mt-6 rounded-xl bg-soft p-4 text-xs text-slate-600">
        <p className="font-semibold text-navy">Staging demo accounts</p>
        <p>student@cleanbid.local · CleanBid-Student-2026</p>
        <p>owner@cleanbid.local · CleanBid-Owner-2026</p>
        <p>instructor@cleanbid.local · CleanBid-Teach-2026</p>
      </div>
    </main>
  );
}
