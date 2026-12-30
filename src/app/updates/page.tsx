import { PageIntro } from "@/components/ui";
export const metadata = { title: "Updates" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="Product updates" />
      <article className="rounded-xl border bg-white p-5">
        <p className="text-sm text-slate-500">30 December 2026</p>
        <h2 className="mt-1 text-xl font-semibold text-navy">Staging platform opened</h2>
        <p className="mt-2 text-slate-700">The CleanBid school, tools, sandbox checkout, and certificate verification are available for review. Live payments and external email remain off.</p>
      </article>
    </main>
  );
}
