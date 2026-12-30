import { submitExamAction } from "@/app/actions";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function ExamAttemptPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return null;
  const { id } = await params;
  const attempts = await sql<{ user_id: string; status: string; question_ids: string[] | string; auto_score: number | null; total_score: number | null }>(
    "select user_id, status, question_ids, auto_score, total_score from exam_attempts where id = $1",
    [id],
  );
  const attempt = attempts[0];
  if (!attempt || attempt.user_id !== user.id) return <p>Exam not found.</p>;
  const ids = typeof attempt.question_ids === "string" ? JSON.parse(attempt.question_ids) : attempt.question_ids;
  const questions = [];
  for (const qid of ids as string[]) {
    const rows = await sql<{ id: string; kind: string; prompt: string; choices: string[] | string | null }>(
      "select id, kind, prompt, choices from exam_questions where id = $1",
      [qid],
    );
    questions.push(rows[0]);
  }
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Exam</h1>
      <p className="mt-2 text-sm">Status: {attempt.status}. Auto score: {attempt.auto_score ?? "—"}. Total: {attempt.total_score ?? "pending"}.</p>
      {attempt.status === "in_progress" ? (
        <form action={submitExamAction} className="mt-6 space-y-6">
          <input type="hidden" name="attemptId" value={id} />
          {questions.map((question) => {
            const choices = typeof question.choices === "string" ? JSON.parse(question.choices) : question.choices;
            return (
              <fieldset key={question.id} className="rounded-xl border bg-white p-4">
                <legend className="font-medium">{question.prompt}</legend>
                {question.kind === "written" ? (
                  <textarea name={`w_${question.id}`} required className="mt-2 w-full rounded-lg border p-2" rows={4} />
                ) : (
                  (choices ?? []).map((choice: string, index: number) => (
                    <label key={choice} className="mt-2 block text-sm"><input type="radio" name={`q_${question.id}`} value={index} required /> {choice}</label>
                  ))
                )}
              </fieldset>
            );
          })}
          <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Submit exam</button>
        </form>
      ) : (
        <p className="mt-4">This sitting is closed. A certificate is issued only after written grading is complete and the score is at least 70.</p>
      )}
    </main>
  );
}
