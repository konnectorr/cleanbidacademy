import { notFound } from "next/navigation";
import { bookmarkLessonAction, completeLessonAction, saveNoteAction, submitAssignmentAction } from "@/app/actions";
import { canAccessLesson } from "@/lib/access";
import { getSessionUser, userProducts } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const user = await getSessionUser();
  if (!user) return null;
  const { slug } = await params;
  const rows = await sql<{
    id: string;
    title: string;
    body: string;
    assignment: string;
    access_tier: "starter" | "essentials" | "professional";
    knowledge_check: { prompt: string; choices: string[]; answer: number }[] | string;
  }>("select id, title, body, assignment, access_tier, knowledge_check from lessons where slug = $1", [slug]);
  const lesson = rows[0];
  if (!lesson) notFound();
  const products = await userProducts(user.id);
  if (!canAccessLesson(products, lesson.access_tier)) {
    return <main><h1 className="text-2xl font-bold text-navy">This lesson is locked</h1><p className="mt-2">Enroll in the matching course to open it.</p></main>;
  }
  await sql(
    `insert into lesson_progress (user_id, lesson_id, last_viewed_at) values ($1,$2,now())
     on conflict (user_id, lesson_id) do update set last_viewed_at = now()`,
    [user.id, lesson.id],
  );
  const note = await sql<{ body: string }>("select body from lesson_notes where user_id = $1 and lesson_id = $2", [user.id, lesson.id]);
  const checks = typeof lesson.knowledge_check === "string" ? JSON.parse(lesson.knowledge_check) : lesson.knowledge_check;
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">{lesson.title}</h1>
      <article className="prose-clean mt-6" dangerouslySetInnerHTML={{ __html: markdownish(lesson.body) }} />
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Knowledge check</h2>
        <ul className="mt-3 space-y-3 text-sm">
          {(checks ?? []).map((item: { prompt: string; choices: string[]; answer: number }) => (
            <li key={item.prompt} className="rounded-lg bg-white p-3">
              <p className="font-medium">{item.prompt}</p>
              <p className="text-slate-600">Answer: {item.choices[item.answer]}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-8 rounded-xl border bg-white p-4">
        <h2 className="font-semibold">Assignment</h2>
        <p className="mt-2 text-sm">{lesson.assignment}</p>
        <form action={submitAssignmentAction} className="mt-3 space-y-2">
          <input type="hidden" name="lessonId" value={lesson.id} />
          <textarea name="body" required className="w-full rounded-lg border p-2" rows={4} />
          <button className="rounded-lg bg-navy px-3 py-2 text-sm font-semibold text-white" type="submit">Save assignment</button>
        </form>
      </section>
      <form action={saveNoteAction} className="mt-6 space-y-2">
        <input type="hidden" name="lessonId" value={lesson.id} />
        <label className="block text-sm font-medium">Private notes<textarea name="body" defaultValue={note[0]?.body ?? ""} className="mt-1 w-full rounded-lg border p-2" rows={3} /></label>
        <button className="rounded-lg border px-3 py-2 text-sm font-semibold" type="submit">Save note</button>
      </form>
      <div className="mt-4 flex gap-3">
        <form action={completeLessonAction}>
          <input type="hidden" name="lessonId" value={lesson.id} />
          <button className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white" type="submit">Mark complete</button>
        </form>
        <form action={bookmarkLessonAction}>
          <input type="hidden" name="lessonId" value={lesson.id} />
          <button className="rounded-lg border px-3 py-2 text-sm font-semibold" type="submit">Toggle bookmark</button>
        </form>
      </div>
    </main>
  );
}

function markdownish(body: string): string {
  const escaped = body
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^\- (.*)$/gm, "<li>$1</li>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^/, "<p>")
    .concat("</p>");
}
