import { unsubscribeAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";
export default function Page() {
  return (
    <main className="mx-auto max-w-md px-4 pb-16">
      <PageIntro title="Unsubscribe" lede="Stop marketing email. Transactional receipts may still be logged for purchases." />
      <form action={unsubscribeAction} className="space-y-3 rounded-2xl border bg-white p-6">
        <label className="block text-sm">Email<input required name="email" type="email" className="mt-1 w-full rounded border px-3 py-2" /></label>
        <button className="rounded-lg bg-navy px-4 py-2 font-semibold text-white" type="submit">Unsubscribe</button>
      </form>
    </main>
  );
}
