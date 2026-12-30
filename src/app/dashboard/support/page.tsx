import { supportAction } from "@/app/actions";
export default function Page() {
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Support</h1>
      <form action={supportAction} className="mt-4 space-y-3 rounded-xl border bg-white p-4">
        <label className="block text-sm">Subject<input required name="subject" className="mt-1 w-full rounded border px-3 py-2" /></label>
        <label className="block text-sm">Message<textarea required name="body" className="mt-1 w-full rounded border p-2" rows={4} /></label>
        <button className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white" type="submit">Send to support queue</button>
      </form>
    </main>
  );
}
