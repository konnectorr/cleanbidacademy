import { PageIntro } from "@/components/ui";
export const metadata = { title: "About" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="About CleanBid" lede="CleanBid teaches the business behind the clean: pricing, clients, operations, and the first commercial contract." />
      <div className="space-y-4 text-slate-700">
        <p>The courses are written and self-paced. The tools are calculators and worksheets you can check by hand.</p>
        <p>CleanBid does not claim government accreditation, a trade license, or a guaranteed income.</p>
        <p>Reviews appear only when a real student submits one and it is published. Until then the reviews page stays empty.</p>
      </div>
    </main>
  );
}
