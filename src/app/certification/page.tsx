import { PageIntro, ButtonLink } from "@/components/ui";
export const metadata = { title: "Certification" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="Certificate of completion" lede="Optional open-book exam for Essentials and Professional." />
      <div className="space-y-3 text-slate-700">
        <p>The exam is 100 marks. 70 is required to pass. You may retry twice after the first sitting.</p>
        <p>Multiple-choice and scenario questions are auto-graded. Written answers go to an instructor queue.</p>
        <p>A certificate is issued only after grading is complete. Anyone with the certificate ID can verify it. CleanBid does not publish a student directory.</p>
        <p>This is not a government license or an accredited qualification.</p>
      </div>
      <div className="mt-6"><ButtonLink href="/verify">Verify a certificate</ButtonLink></div>
    </main>
  );
}
