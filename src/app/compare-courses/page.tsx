import { PageIntro } from "@/components/ui";
export const metadata = { title: "Compare courses" };
export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <PageIntro title="Compare courses" />
      <table className="w-full overflow-hidden rounded-xl border bg-white text-left text-sm">
        <thead className="bg-soft"><tr><th className="p-3"> </th><th className="p-3">Starter</th><th className="p-3">Essentials</th><th className="p-3">Professional</th></tr></thead>
        <tbody>
          <tr className="border-t"><td className="p-3">Price</td><td className="p-3">Free</td><td className="p-3">$197</td><td className="p-3">$397</td></tr>
          <tr className="border-t"><td className="p-3">Modules</td><td className="p-3">Starter track</td><td className="p-3">01–08</td><td className="p-3">01–16</td></tr>
          <tr className="border-t"><td className="p-3">Exam and certificate</td><td className="p-3">No</td><td className="p-3">Yes</td><td className="p-3">Yes</td></tr>
          <tr className="border-t"><td className="p-3">Commercial bid modules</td><td className="p-3">No</td><td className="p-3">No</td><td className="p-3">Yes</td></tr>
        </tbody>
      </table>
    </main>
  );
}
