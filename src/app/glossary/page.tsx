import { PageIntro } from "@/components/ui";
import { GLOSSARY } from "@/content/glossary";
export const metadata = { title: "Glossary" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="Glossary" />
      <dl className="space-y-4">
        {GLOSSARY.map((item) => (
          <div key={item.term} className="rounded-xl border bg-white p-4">
            <dt className="font-semibold text-navy">{item.term}</dt>
            <dd className="mt-1 text-slate-700">{item.definition}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
