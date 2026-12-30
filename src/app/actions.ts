"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { canAccessLesson, canGradeExams, isStaff } from "@/lib/access";
import { createSession, destroySession, getSessionUser, loginUser, registerUser, userProducts } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { createPendingOrder, handleProviderWebhook, orderMatchesCheckoutToken, refundOrder } from "@/lib/commerce";
import { ensureReady, newId, sql } from "@/lib/db";
import { brandedEmail, sendSandboxEmail } from "@/lib/email";
import { canIssueCertificate, finalizeScore, gradeAutoQuestions, retriesRemaining, selectExamPaper, type ExamQuestion } from "@/lib/exam";
import { scoreQuiz, type QuizAnswers } from "@/lib/quiz";
import { assertRateLimit, clientBucket, clip } from "@/lib/rate-limit";

function str(form: FormData, key: string, max = 200): string {
  return clip(String(form.get(key) ?? ""), max);
}

export async function registerAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("register"), 8);
  const user = await registerUser({
    email: str(form, "email", 120),
    password: str(form, "password", 200),
    displayName: str(form, "displayName", 80),
    marketingConsent: form.get("marketing") === "on",
  });
  await createSession(user.id);
  await sendSandboxEmail({
    sequence: "A",
    template: "welcome",
    to: user.email,
    body: brandedEmail("Welcome", ["Your CleanBid account is ready.", "The free Starter track is open in your dashboard."]),
  });
  redirect("/dashboard");
}

export async function loginAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("login"), 12);
  const user = await loginUser(str(form, "email", 120), str(form, "password", 200));
  await createSession(user.id);
  redirect(isStaff(user.role) && str(form, "next") === "admin" ? "/admin" : "/dashboard");
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function leadAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("lead"), 8);
  const email = str(form, "email", 120).toLowerCase();
  const consent = form.get("consent") === "on";
  if (!email.includes("@")) throw new Error("Enter a valid email.");
  await sql("insert into leads (id, email, name, source, consent, payload) values ($1,$2,$3,$4,$5,$6)", [
    newId("led"),
    email,
    str(form, "name", 80) || null,
    str(form, "source") || "homepage",
    consent,
    JSON.stringify({ note: str(form, "note", 500) }),
  ]);
  if (consent) {
    await sql(
      `insert into email_consent (email, marketing, transactional, unsubscribed) values ($1,true,true,false)
       on conflict (email) do update set marketing = true, unsubscribed = false, updated_at = now()`,
      [email],
    );
    await sendSandboxEmail({
      sequence: "D",
      template: "lead_nurture",
      to: email,
      marketing: true,
      body: brandedEmail("Your next step", [
        "You asked CleanBid to email you.",
        "Start with the free Starter track or the 60-second course quiz.",
      ]),
    });
  }
  redirect("/thank-you");
}

export async function contactAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("contact"), 8);
  await sql("insert into applications (id, kind, name, email, message) values ($1,$2,$3,$4,$5)", [
    newId("app"),
    str(form, "kind", 40) || "contact",
    str(form, "name", 80),
    str(form, "email", 120).toLowerCase(),
    str(form, "message", 2000),
  ]);
  redirect("/thank-you");
}

export async function quizAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("quiz"), 12);
  const answers: QuizAnswers = {
    stage: str(form, "stage") as QuizAnswers["stage"],
    goal: str(form, "goal") as QuizAnswers["goal"],
    time: str(form, "time") as QuizAnswers["time"],
    budget: str(form, "budget") as QuizAnswers["budget"],
  };
  const result = scoreQuiz(answers);
  const email = str(form, "email", 120).toLowerCase();
  const consent = form.get("consent") === "on";
  await sql("insert into quiz_results (id, email, answers, recommendation, scores) values ($1,$2,$3,$4,$5)", [
    newId("qz"),
    consent && email ? email : null,
    JSON.stringify(answers),
    result.course,
    JSON.stringify(result.scores),
  ]);
  if (consent && email.includes("@")) {
    await sql("insert into leads (id, email, source, consent, payload) values ($1,$2,'quiz',true,$3)", [
      newId("led"),
      email,
      JSON.stringify(result),
    ]);
  }
  redirect(`/course-quiz?result=${result.course}&s=${result.scores.starter}&e=${result.scores.essentials}&p=${result.scores.professional}`);
}

export async function checkoutAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("checkout"), 10);
  const user = await getSessionUser();
  const email = (user?.email || str(form, "email", 120)).toLowerCase();
  if (!email.includes("@")) throw new Error("Enter a valid email.");
  const productId = str(form, "productId", 40);
  const bump = str(form, "bump", 40);
  const items = [{ productId }];
  if (bump) items.push({ productId: bump });
  const order = await createPendingOrder({
    userId: user?.id,
    email,
    items,
    couponCode: str(form, "coupon", 40) || undefined,
    provider: "sandbox",
  });
  const jar = await cookies();
  jar.set("cb_checkout", order.checkoutToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 30,
  });
  redirect(`/checkout/sandbox?order=${order.orderId}`);
}

export async function sandboxPayAction(form: FormData) {
  await ensureReady();
  const orderId = str(form, "orderId", 80);
  const outcome = str(form, "outcome", 12);
  const jar = await cookies();
  const token = jar.get("cb_checkout")?.value ?? "";
  if (!(await orderMatchesCheckoutToken(orderId, token))) {
    throw new Error("This checkout session is not valid.");
  }
  const pending = await sql<{ user_id: string | null }>("select user_id from orders where id = $1", [orderId]);
  if (pending[0]?.user_id) {
    const user = await getSessionUser();
    if (!user || user.id !== pending[0].user_id) throw new Error("This checkout session is not valid.");
  }
  const eventId = `sandbox_${orderId}_${outcome}`;
  if (outcome === "fail") {
    await handleProviderWebhook({ id: eventId, type: "checkout.failed", orderId });
    redirect(`/checkout/sandbox?order=${orderId}&failed=1`);
  }
  await handleProviderWebhook({ id: eventId, type: "checkout.completed", orderId, providerRef: eventId });
  jar.delete("cb_checkout");
  redirect(`/thank-you?order=${orderId}`);
}

export async function completeLessonAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const lessonId = str(form, "lessonId");
  const lessons = await sql<{ access_tier: "starter" | "essentials" | "professional"; slug: string }>(
    "select access_tier, slug from lessons where id = $1",
    [lessonId],
  );
  const lesson = lessons[0];
  if (!lesson || !canAccessLesson(await userProducts(user.id), lesson.access_tier)) {
    throw new Error("You do not have access to this lesson.");
  }
  await sql(
    `insert into lesson_progress (user_id, lesson_id, completed, last_viewed_at)
     values ($1,$2,true,now())
     on conflict (user_id, lesson_id) do update set completed = true, last_viewed_at = now()`,
    [user.id, lessonId],
  );
  revalidatePath("/dashboard");
  redirect(`/dashboard/lessons/${lesson.slug}`);
}

export async function bookmarkLessonAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const lessonId = str(form, "lessonId");
  await sql(
    `insert into lesson_progress (user_id, lesson_id, bookmarked, last_viewed_at)
     values ($1,$2,true,now())
     on conflict (user_id, lesson_id) do update set bookmarked = not lesson_progress.bookmarked, last_viewed_at = now()`,
    [user.id, lessonId],
  );
  revalidatePath("/dashboard/lessons");
}

export async function saveNoteAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  await sql(
    `insert into lesson_notes (id, user_id, lesson_id, body, updated_at)
     values ($1,$2,$3,$4,now())
     on conflict (user_id, lesson_id) do update set body = excluded.body, updated_at = now()`,
    [newId("nte"), user.id, str(form, "lessonId"), str(form, "body")],
  );
  revalidatePath("/dashboard");
}

export async function submitAssignmentAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  await sql("insert into assignment_submissions (id, user_id, lesson_id, body) values ($1,$2,$3,$4)", [
    newId("asg"),
    user.id,
    str(form, "lessonId"),
    str(form, "body"),
  ]);
  revalidatePath("/dashboard");
}

export async function startExamAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const courseId = str(form, "courseId");
  const products = await userProducts(user.id);
  if (courseId === "professional" && !products.includes("professional")) throw new Error("Professional access required.");
  if (courseId === "essentials" && !products.includes("essentials") && !products.includes("professional")) {
    throw new Error("Essentials access required.");
  }
  const prior = await sql<{ id: string }>(
    "select id from exam_attempts where user_id = $1 and course_id = $2 and status <> 'in_progress'",
    [user.id, courseId],
  );
  if (retriesRemaining(prior.length) <= 0 && prior.length > 0) {
    const passed = await sql("select id from exam_attempts where user_id = $1 and course_id = $2 and status = 'passed'", [
      user.id,
      courseId,
    ]);
    if (!passed.length) throw new Error("No exam attempts remain.");
  }
  const open = await sql<{ id: string }>(
    "select id from exam_attempts where user_id = $1 and course_id = $2 and status = 'in_progress'",
    [user.id, courseId],
  );
  if (open[0]) redirect(`/dashboard/exams/${open[0].id}`);
  const bank = await sql<ExamQuestion & { correct_index: number | null; course_id: string }>(
    "select id, kind, prompt, choices, correct_index, marks from exam_questions where course_id = $1",
    [courseId],
  );
  const questions = bank.map((q) => ({
    id: q.id,
    kind: q.kind,
    prompt: q.prompt,
    choices: typeof q.choices === "string" ? JSON.parse(q.choices) : q.choices,
    correctIndex: q.correct_index,
    marks: q.marks,
  }));
  const paper = selectExamPaper(questions, Date.now() % 100000);
  const attemptId = newId("att");
  await sql(
    "insert into exam_attempts (id, user_id, course_id, status, question_ids) values ($1,$2,$3,'in_progress',$4)",
    [attemptId, user.id, courseId, JSON.stringify(paper.map((q) => q.id))],
  );
  redirect(`/dashboard/exams/${attemptId}`);
}

export async function submitExamAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const attemptId = str(form, "attemptId");
  const attempts = await sql<{ user_id: string; status: string; question_ids: string[] | string; course_id: string }>(
    "select user_id, status, question_ids, course_id from exam_attempts where id = $1",
    [attemptId],
  );
  const attempt = attempts[0];
  if (!attempt || attempt.user_id !== user.id || attempt.status !== "in_progress") throw new Error("Exam is not open.");
  const ids = typeof attempt.question_ids === "string" ? JSON.parse(attempt.question_ids) : attempt.question_ids;
  const questions: ExamQuestion[] = [];
  for (const id of ids as string[]) {
    const rows = await sql<{ id: string; kind: ExamQuestion["kind"]; prompt: string; choices: string[] | string; correct_index: number | null; marks: number }>(
      "select id, kind, prompt, choices, correct_index, marks from exam_questions where id = $1",
      [id],
    );
    const q = rows[0];
    questions.push({
      id: q.id,
      kind: q.kind,
      prompt: q.prompt,
      choices: typeof q.choices === "string" ? JSON.parse(q.choices) : q.choices,
      correctIndex: q.correct_index,
      marks: q.marks,
    });
    const written = str(form, `w_${id}`);
    const selected = form.get(`q_${id}`);
    await sql(
      `insert into exam_answers (id, attempt_id, question_id, selected_index, written_text)
       values ($1,$2,$3,$4,$5)
       on conflict (attempt_id, question_id) do update set selected_index = excluded.selected_index, written_text = excluded.written_text`,
      [newId("ans"), attemptId, id, selected == null || selected === "" ? null : Number(selected), written || null],
    );
  }
  const answers = [];
  for (const id of ids as string[]) {
    const selected = form.get(`q_${id}`);
    answers.push({
      questionId: id,
      selectedIndex: selected == null || selected === "" ? null : Number(selected),
      writtenText: str(form, `w_${id}`) || null,
    });
  }
  const graded = gradeAutoQuestions(questions, answers);
  const status = graded.writtenPending ? "awaiting_review" : graded.autoScore >= 70 ? "passed" : "failed";
  await sql(
    `update exam_attempts set status = $2, auto_score = $3, total_score = $4, submitted_at = now() where id = $1`,
    [attemptId, status, graded.autoScore, graded.writtenPending ? null : graded.autoScore],
  );
  await sendSandboxEmail({
    sequence: "E",
    template: "exam_received",
    to: user.email,
    body: brandedEmail("Exam received", [
      "Your exam was submitted.",
      graded.writtenPending
        ? "Written answers are waiting for instructor review. A certificate is not issued until grading is complete."
        : `Auto-graded score: ${graded.autoScore}.`,
    ]),
  });
  redirect(`/dashboard/exams/${attemptId}`);
}

export async function gradeWrittenAction(form: FormData) {
  const user = await getSessionUser();
  if (!user || !canGradeExams(user.role)) throw new Error("Not allowed");
  const attemptId = str(form, "attemptId");
  const attempts = await sql<{ user_id: string; auto_score: number; course_id: string; status: string }>(
    "select user_id, auto_score, course_id, status from exam_attempts where id = $1",
    [attemptId],
  );
  const attempt = attempts[0];
  if (!attempt || attempt.status !== "awaiting_review") throw new Error("Nothing to grade.");
  const written = await sql<{ id: string; question_id: string; marks: number }>(
    `select a.id, a.question_id, q.marks from exam_answers a
     join exam_questions q on q.id = a.question_id
     where a.attempt_id = $1 and q.kind = 'written'`,
    [attemptId],
  );
  let writtenScore = 0;
  for (const row of written) {
    const awarded = Math.max(0, Math.min(row.marks, Number(form.get(`marks_${row.question_id}`) ?? 0)));
    writtenScore += awarded;
    await sql("update exam_answers set awarded_marks = $2 where id = $1", [row.id, awarded]);
  }
  const final = finalizeScore({ autoScore: attempt.auto_score ?? 0, writtenScore });
  await sql(
    `update exam_attempts set written_score = $2, total_score = $3, status = $4, graded_at = now() where id = $1`,
    [attemptId, writtenScore, final.total, final.passed ? "passed" : "failed"],
  );
  if (canIssueCertificate({ status: final.passed ? "passed" : "failed", writtenPending: false, passed: final.passed })) {
    const student = await sql<{ display_name: string; email: string }>("select display_name, email from users where id = $1", [
      attempt.user_id,
    ]);
    const course = await sql<{ title: string }>("select title from courses where id = $1", [attempt.course_id]);
    const publicId = `CB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    await sql(
      `insert into certificates (id, public_id, user_id, course_id, display_name, course_title, status)
       values ($1,$2,$3,$4,$5,$6,'valid')`,
      [newId("crt"), publicId, attempt.user_id, attempt.course_id, student[0].display_name, course[0]?.title ?? attempt.course_id],
    );
    await sendSandboxEmail({
      sequence: "E",
      template: "certificate_issued",
      to: student[0].email,
      body: brandedEmail("Certificate issued", [
        `Certificate ${publicId} is ready.`,
        "Verify it at /verify. This is a certificate of completion, not a government license.",
      ]),
    });
  }
  await audit(user.id, "grade_exam", "exam_attempt", attemptId, `score ${final.total}`);
  revalidatePath("/admin/submissions");
  redirect("/admin/submissions");
}

export async function revokeCertificateAction(form: FormData) {
  const user = await getSessionUser();
  if (!user || !isStaff(user.role)) throw new Error("Not allowed");
  await sql("update certificates set status = 'revoked', revoked_at = now(), revoke_reason = $2 where public_id = $1", [
    str(form, "publicId"),
    str(form, "reason") || "Revoked by staff",
  ]);
  await audit(user.id, "revoke_certificate", "certificate", str(form, "publicId"));
  revalidatePath("/admin/certificates");
}

export async function refundAction(form: FormData) {
  const user = await getSessionUser();
  if (!user || !(user.role === "owner" || user.role === "admin" || user.role === "finance")) throw new Error("Not allowed");
  await refundOrder(str(form, "orderId"), Number(str(form, "amountCents")), str(form, "reason") || "Requested refund", user.id);
  await audit(user.id, "refund", "order", str(form, "orderId"));
  revalidatePath("/admin/refunds");
}

export async function saveToolAction(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  await sql("insert into tool_saves (id, user_id, tool_slug, payload) values ($1,$2,$3,$4)", [
    newId("tol"),
    user.id,
    str(form, "tool"),
    str(form, "payload"),
  ]);
  redirect("/dashboard/tools");
}

export async function supportAction(form: FormData) {
  const user = await getSessionUser();
  await ensureReady();
  await assertRateLimit(await clientBucket("support"), 8);
  await sql("insert into support_tickets (id, user_id, email, subject, body) values ($1,$2,$3,$4,$5)", [
    newId("sup"),
    user?.id ?? null,
    user?.email ?? str(form, "email", 120),
    str(form, "subject", 120),
    str(form, "body", 2000),
  ]);
  redirect("/dashboard/support?sent=1");
}

export async function unsubscribeAction(form: FormData) {
  await ensureReady();
  await assertRateLimit(await clientBucket("unsubscribe"), 8);
  const email = str(form, "email", 120).toLowerCase();
  await sql(
    `insert into email_consent (email, marketing, transactional, unsubscribed) values ($1,false,true,true)
     on conflict (email) do update set marketing = false, unsubscribed = true, updated_at = now()`,
    [email],
  );
  redirect("/thank-you?unsubscribed=1");
}

export async function enrollStarterAction() {
  const user = await getSessionUser();
  if (!user) redirect("/register");
  await sql(
    `insert into enrollments (id, user_id, product_id, status) values ($1,$2,'starter','active')
     on conflict (user_id, product_id) do update set status = 'active'`,
    [newId("enr"), user.id],
  );
  redirect("/dashboard/courses");
}
