import { registerAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-16">
      <PageIntro title="Create an account" lede="Registration opens the free Starter track. Paid lessons stay locked until purchase." />
      <form action={registerAction} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
        <label className="block text-sm font-medium">Display name<input required name="displayName" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="block text-sm font-medium">Email<input required name="email" type="email" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="block text-sm font-medium">Password<input required minLength={10} name="password" type="password" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="marketing" className="mt-1" /> Send me optional CleanBid email. I can unsubscribe.</label>
        <button className="w-full rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Create account</button>
      </form>
    </main>
  );
}
