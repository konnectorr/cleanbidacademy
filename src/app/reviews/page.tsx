import { PageIntro } from "@/components/ui";
export const metadata = { title: "Reviews" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="Student reviews" lede="No reviews have been published yet." />
      <p className="text-slate-700">CleanBid will publish reviews only from verified students who agree to be quoted. There are no placeholder testimonials on this page.</p>
    </main>
  );
}
