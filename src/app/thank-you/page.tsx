import Link from "next/link";
import { PageIntro } from "@/components/ui";
export default async function Page({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <PageIntro title="Thank you" lede={order ? `Order ${order} was recorded.` : "Your request was recorded."} />
      <Link href="/dashboard" className="font-semibold text-brand">Go to dashboard</Link>
    </main>
  );
}
