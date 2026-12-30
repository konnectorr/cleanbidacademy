import { contactAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <main className="mx-auto max-w-lg px-4 pb-16">
      <PageIntro title="Contact" lede="Send a message. It is stored for the support queue. External email is not sent from this staging build." />
      <form action={contactAction} className="space-y-3 rounded-2xl border bg-white p-6">
        <input type="hidden" name="kind" value="contact" />
        <label className="block text-sm">Name<input required name="name" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="block text-sm">Email<input required name="email" type="email" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="block text-sm">Message<textarea required name="message" className="mt-1 w-full rounded-lg border px-3 py-2" rows={5} /></label>
        <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Send</button>
      </form>
    </main>
  );
}
