import { notFound } from "next/navigation";
import { enrollStarterAction } from "@/app/actions";
import { ButtonLink, Card, PageIntro } from "@/components/ui";
import { productById, formatUsd } from "@/content/catalog";
import { modulesForCourse } from "@/content/modules";
import { ensureReady, sql } from "@/lib/db";

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productById(slug);
  if (!product || !["starter", "essentials", "professional"].includes(product.id)) notFound();
  await ensureReady();
  const lessons = await sql<{ title: string; slug: string; module_id: string }>(
    "select title, slug, module_id from lessons order by sort_order",
  );
  const modules = modulesForCourse(product.id);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <PageIntro title={product.title} lede={product.summary} />
      <Card>
        <p className="text-2xl font-semibold text-navy">{product.priceCents === 0 ? "Free" : formatUsd(product.priceCents)}</p>
        <p className="mt-2 text-sm text-slate-600">Written lessons. Optional exam and certificate of completion on paid tracks after grading.</p>
        <div className="mt-4 flex gap-3">
          {product.id === "starter" ? (
            <form action={enrollStarterAction}>
              <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Open Starter</button>
            </form>
          ) : (
            <ButtonLink href={`/checkout?product=${product.id}`}>Enroll</ButtonLink>
          )}
          <ButtonLink href="/compare-courses" variant="ghost">Compare</ButtonLink>
        </div>
      </Card>
      <ol className="mt-8 space-y-4">
        {modules.map((mod) => (
          <li key={mod.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-brand">{mod.number === 0 ? "Starter" : `Module ${String(mod.number).padStart(2, "0")}`}</p>
            <h2 className="text-lg font-semibold text-navy">{mod.title}</h2>
            <p className="text-sm text-slate-600">{mod.summary}</p>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {lessons.filter((lesson) => lesson.module_id === mod.id).map((lesson) => (
                <li key={lesson.slug}>{lesson.title}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
