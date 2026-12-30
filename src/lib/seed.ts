import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { PRODUCTS } from "@/content/catalog";
import { EXAM_BANK } from "@/content/exam-bank";
import { ALL_LESSONS } from "@/content/lessons";
import { MODULES } from "@/content/modules";
import { BLOG_POSTS } from "@/content/blog";
import { RESOURCES } from "@/content/resources-meta";
import { newId, sql, withSeedLock } from "./db";
import { hashPassword, randomToken } from "./password";

const DEMO_USERS = [
  { email: "owner@cleanbid.local", name: "CleanBid Owner", role: "owner" },
  { email: "admin@cleanbid.local", name: "CleanBid Admin", role: "admin" },
  { email: "instructor@cleanbid.local", name: "CleanBid Instructor", role: "instructor" },
  { email: "editor@cleanbid.local", name: "CleanBid Editor", role: "editor" },
  { email: "support@cleanbid.local", name: "CleanBid Support", role: "support" },
  { email: "finance@cleanbid.local", name: "CleanBid Finance", role: "finance" },
  { email: "student@cleanbid.local", name: "Demo Student", role: "student" },
  { email: "starter@cleanbid.local", name: "Starter Student", role: "student" },
] as const;

function seedLocalDemoAccounts(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") === "";
}

async function retirePublishedDemoAccounts(): Promise<void> {
  if (seedLocalDemoAccounts()) return;
  const emails = DEMO_USERS.map((demo) => demo.email);
  const found: { id: string }[] = [];
  for (const email of emails) {
    const rows = await sql<{ id: string }>("select id from users where email = $1", [email]);
    if (rows[0]) found.push(rows[0]);
  }
  if (found.length === 0) return;

  let holder = await sql<{ id: string }>("select id from users where email = 'certificates@cleanbid.local'");
  if (!holder[0]) {
    const id = newId("usr");
    await sql(
      `insert into users (id, email, password_hash, display_name, role, email_verified) values ($1,$2,$3,$4,'student',true)`,
      [id, "certificates@cleanbid.local", await hashPassword(randomToken()), "Certificate record"],
    );
    holder = [{ id }];
  }
  for (const user of found) {
    await sql("update certificates set user_id = $2 where user_id = $1", [user.id, holder[0].id]);
    await sql("update orders set user_id = null where user_id = $1", [user.id]);
    await sql("update support_tickets set user_id = null where user_id = $1", [user.id]);
    await sql("delete from users where id = $1", [user.id]);
  }
}

export async function seedIfNeeded(): Promise<void> {
  await withSeedLock(seedLocked);
}

async function seedLocked(): Promise<void> {
  await retirePublishedDemoAccounts();
  const courses = await sql<{ count: string }>("select count(*)::text as count from courses");
  if (Number(courses[0]?.count ?? 0) > 0) {
    await syncCatalogContent();
    return;
  }

  for (const product of PRODUCTS) {
    await sql(
      `insert into courses (id, slug, title, summary, price_cents, billing, published, sort_order)
       values ($1,$2,$3,$4,$5,$6,true,$7)`,
      [product.id, product.slug, product.title, product.summary, product.priceCents, product.billing, PRODUCTS.indexOf(product)],
    );
  }

  for (const mod of MODULES) {
    await sql(
      `insert into modules (id, course_track, number, title, summary, sort_order) values ($1,$2,$3,$4,$5,$6)`,
      [mod.id, mod.track, mod.number, mod.title, mod.summary, mod.number],
    );
  }

  for (const lesson of ALL_LESSONS) {
    await sql(
      `insert into lessons (id, module_id, slug, title, minutes, body, assignment, knowledge_check, access_tier, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10)`,
      [
        lesson.id,
        lesson.moduleId,
        lesson.slug,
        lesson.title,
        lesson.minutes,
        lesson.body,
        lesson.assignment,
        JSON.stringify(lesson.knowledgeCheck),
        lesson.accessTier,
        lesson.sortOrder,
      ],
    );
  }

  for (const question of EXAM_BANK) {
    await sql(
      `insert into exam_questions (id, course_id, kind, prompt, choices, correct_index, marks, module_number, explanation, rubric)
       values ($1,$2,$3,$4,$5::jsonb,$6,$7,$8,$9,$10)`,
      [
        question.id,
        question.courseId,
        question.kind,
        question.prompt,
        JSON.stringify(question.choices ?? null),
        question.correctIndex ?? null,
        question.marks,
        question.moduleNumber,
        question.explanation ?? null,
        question.rubric ?? null,
      ],
    );
  }

  for (const post of BLOG_POSTS) {
    await sql(
      `insert into blog_posts (id, slug, title, excerpt, body, published) values ($1,$2,$3,$4,$5,true)`,
      [post.id, post.slug, post.title, post.excerpt, post.body],
    );
  }

  for (const resource of RESOURCES) {
    await sql(
      `insert into resources (id, slug, title, description, tier, format, filename, legal_draft, body)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [resource.id, resource.slug, resource.title, resource.description, resource.tier, resource.format, resource.filename, resource.legalDraft, resource.body],
    );
  }

  await sql(`insert into coupons (code, percent_off, active) values ('WELCOME10', 10, true), ('UPGRADE', 0, true)`);
  await sql(`update coupons set amount_off_cents = 5000 where code = 'UPGRADE'`);
  await sql(`insert into settings (key, value) values ('support_email', 'support@cleanbid.local'), ('payments', 'sandbox')`);
  await sql(`insert into promotions (id, title, body, active) values ($1, 'Staging notice', 'Checkout is sandbox-only. No live charges.', true)`, [newId("pro")]);

  let certificateUserId: string;
  if (seedLocalDemoAccounts()) {
    const lines: string[] = [];
    for (const demo of DEMO_USERS) {
      const id = newId("usr");
      const password = randomToken().slice(0, 20);
      lines.push(`${demo.email} ${password}`);
      await sql(
        `insert into users (id, email, password_hash, display_name, role, email_verified) values ($1,$2,$3,$4,$5,true)`,
        [id, demo.email, await hashPassword(password), demo.name, demo.role],
      );
      await sql(`insert into enrollments (id, user_id, product_id, status) values ($1,$2,'starter','active')`, [newId("enr"), id]);
      if (demo.email === "student@cleanbid.local") {
        await sql(`insert into enrollments (id, user_id, product_id, status) values ($1,$2,'essentials','active')`, [newId("enr"), id]);
      }
    }
    const building =
      process.env.NEXT_PHASE === "phase-production-build" || process.env.npm_lifecycle_event === "build";
    if (!building) {
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, "demo-credentials.txt"), `${lines.join("\n")}\n`, { mode: 0o600 });
    }
    const student = await sql<{ id: string }>("select id from users where email = 'student@cleanbid.local'");
    certificateUserId = student[0].id;
  } else {
    certificateUserId = newId("usr");
    await sql(
      `insert into users (id, email, password_hash, display_name, role, email_verified) values ($1,$2,$3,$4,'student',true)`,
      [certificateUserId, "certificates@cleanbid.local", await hashPassword(randomToken()), "Certificate record"],
    );
  }

  await sql(
    `insert into certificates (id, public_id, user_id, course_id, display_name, course_title, status)
     values ($1,'CB-DEMOVALID', $2, 'essentials', 'Demo Student', 'CleanBid Essentials', 'valid')`,
    [newId("crt"), certificateUserId],
  );
  await sql(
    `insert into certificates (id, public_id, user_id, course_id, display_name, course_title, status, revoked_at, revoke_reason)
     values ($1,'CB-DEMOREVOKE', $2, 'essentials', 'Demo Student', 'CleanBid Essentials', 'revoked', now(), 'Sample revoked record for verification testing')`,
    [newId("crt"), certificateUserId],
  );
  await syncCatalogContent();
}

async function syncCatalogContent(): Promise<void> {
  for (const lesson of ALL_LESSONS) {
    await sql(
      `insert into lessons (id, module_id, slug, title, minutes, body, assignment, knowledge_check, access_tier, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10)
       on conflict (id) do update set
         module_id = excluded.module_id,
         slug = excluded.slug,
         title = excluded.title,
         minutes = excluded.minutes,
         body = excluded.body,
         assignment = excluded.assignment,
         knowledge_check = excluded.knowledge_check,
         access_tier = excluded.access_tier,
         sort_order = excluded.sort_order`,
      [
        lesson.id,
        lesson.moduleId,
        lesson.slug,
        lesson.title,
        lesson.minutes,
        lesson.body,
        lesson.assignment,
        JSON.stringify(lesson.knowledgeCheck),
        lesson.accessTier,
        lesson.sortOrder,
      ],
    );
  }

  for (const question of EXAM_BANK) {
    await sql(
      `insert into exam_questions (id, course_id, kind, prompt, choices, correct_index, marks, module_number, explanation, rubric)
       values ($1,$2,$3,$4,$5::jsonb,$6,$7,$8,$9,$10)
       on conflict (id) do update set
         course_id = excluded.course_id,
         kind = excluded.kind,
         prompt = excluded.prompt,
         choices = excluded.choices,
         correct_index = excluded.correct_index,
         marks = excluded.marks,
         module_number = excluded.module_number,
         explanation = excluded.explanation,
         rubric = excluded.rubric`,
      [
        question.id,
        question.courseId,
        question.kind,
        question.prompt,
        JSON.stringify(question.choices ?? null),
        question.correctIndex ?? null,
        question.marks,
        question.moduleNumber,
        question.explanation ?? null,
        question.rubric ?? null,
      ],
    );
  }

  for (const post of BLOG_POSTS) {
    await sql(
      `insert into blog_posts (id, slug, title, excerpt, body, published) values ($1,$2,$3,$4,$5,true)
       on conflict (id) do update set slug = excluded.slug, title = excluded.title, excerpt = excluded.excerpt, body = excluded.body, published = true`,
      [post.id, post.slug, post.title, post.excerpt, post.body],
    );
  }

  for (const resource of RESOURCES) {
    await sql(
      `insert into resources (id, slug, title, description, tier, format, filename, legal_draft, body)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       on conflict (id) do update set
         slug = excluded.slug,
         title = excluded.title,
         description = excluded.description,
         tier = excluded.tier,
         format = excluded.format,
         filename = excluded.filename,
         legal_draft = excluded.legal_draft,
         body = excluded.body`,
      [resource.id, resource.slug, resource.title, resource.description, resource.tier, resource.format, resource.filename, resource.legalDraft, resource.body],
    );
  }
}
