import Link from "next/link";
import { Card, PageIntro } from "@/components/ui";
import { TOOLS } from "@/lib/tools-catalog";

export const metadata = { title: "Business tools" };

export default function ToolsPage() {
  return (
    <main>
      <PageIntro eyebrow="Free to use" title="Cleaning business tools" lede="Every calculator works without an email address. Saving a result to an account is optional." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-2">
        {TOOLS.map((tool) => (
          <Card key={tool.slug}>
            <h2 className="text-xl font-semibold text-navy">{tool.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{tool.summary}</p>
            <Link href={`/tools/${tool.slug}`} className="mt-4 inline-block font-semibold text-brand">Open tool</Link>
          </Card>
        ))}
      </div>
    </main>
  );
}
