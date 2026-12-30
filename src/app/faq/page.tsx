import { PageIntro } from "@/components/ui";
const FAQ = [
  ["Is Starter free?", "Yes. Create an account to open the free track."],
  ["What do Essentials and Professional cost?", "Essentials is $197. Professional is $397. Both are one-time catalog prices in this build."],
  ["Is the certificate a license?", "No. It is a CleanBid certificate of completion."],
  ["Can I use the calculators without paying?", "Yes."],
  ["Are payments live?", "No. Staging uses a sandbox checkout."],
  ["Do you guarantee clients or contracts?", "No."],
];
export const metadata = { title: "FAQ" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="Frequently asked questions" />
      <dl className="space-y-4">
        {FAQ.map(([q, a]) => <div key={q} className="rounded-xl border bg-white p-4"><dt className="font-semibold text-navy">{q}</dt><dd className="mt-1 text-slate-700">{a}</dd></div>)}
      </dl>
    </main>
  );
}
