import { LEGAL } from "@/content/legal";
import { PageIntro } from "@/components/ui";

export function LegalPage({ slug }: { slug: string }) {
  const page = LEGAL[slug];
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title={page.title} />
      <div className="space-y-4 text-slate-700">
        {page.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </main>
  );
}
