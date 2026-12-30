import { cookies } from "next/headers";
import { ensureReady, newId, sql } from "./db";
import { hashPassword, hashToken, randomToken, verifyPassword } from "./password";
import type { Role } from "./roles";

export type SessionUser = {
  id: string;
  email: string;
  displayName: string;
  role: Role;
};

const COOKIE = "cb_session";
const DAYS = 14;

export async function registerUser(input: {
  email: string;
  password: string;
  displayName: string;
  marketingConsent?: boolean;
}): Promise<SessionUser> {
  await ensureReady();
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@") || input.password.length < 10) {
    throw new Error("Use a valid email and a password of at least 10 characters.");
  }
  const existing = await sql<{ id: string }>("select id from users where email = $1", [email]);
  if (existing.length) throw new Error("An account with that email already exists.");
  const owners = await sql<{ id: string }>("select id from users where role = 'owner' limit 1");
  const role = owners.length === 0 ? "owner" : "student";
  const id = newId("usr");
  await sql(
    `insert into users (id, email, password_hash, display_name, role, marketing_consent)
     values ($1,$2,$3,$4,$5,$6)`,
    [id, email, await hashPassword(input.password), input.displayName.trim() || "Student", role, Boolean(input.marketingConsent)],
  );
  await sql(
    `insert into enrollments (id, user_id, product_id, status) values ($1,$2,'starter','active')`,
    [newId("enr"), id],
  );
  await sql(
    `insert into email_consent (email, marketing, transactional, unsubscribed)
     values ($1,$2,true,false)
     on conflict (email) do update set marketing = excluded.marketing, updated_at = now()`,
    [email, Boolean(input.marketingConsent)],
  );
  return { id, email, displayName: input.displayName.trim() || "Student", role };
}

export async function loginUser(email: string, password: string): Promise<SessionUser> {
  await ensureReady();
  const rows = await sql<{
    id: string;
    email: string;
    display_name: string;
    role: Role;
    password_hash: string;
  }>("select id, email, display_name, role, password_hash from users where email = $1", [
    email.trim().toLowerCase(),
  ]);
  const user = rows[0];
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    throw new Error("Email or password is incorrect.");
  }
  return { id: user.id, email: user.email, displayName: user.display_name, role: user.role };
}

export async function createSession(userId: string): Promise<void> {
  const token = randomToken();
  const expires = new Date(Date.now() + DAYS * 24 * 60 * 60 * 1000);
  await sql("insert into sessions (id, user_id, token_hash, expires_at) values ($1,$2,$3,$4)", [
    newId("ses"),
    userId,
    hashToken(token),
    expires.toISOString(),
  ]);
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await sql("delete from sessions where token_hash = $1", [hashToken(token)]);
  jar.delete(COOKIE);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  await ensureReady();
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  const rows = await sql<{
    id: string;
    email: string;
    display_name: string;
    role: Role;
  }>(
    `select u.id, u.email, u.display_name, u.role
     from sessions s join users u on u.id = s.user_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hashToken(token)],
  );
  const user = rows[0];
  if (!user) return null;
  return { id: user.id, email: user.email, displayName: user.display_name, role: user.role };
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new Error("UNAUTHENTICATED");
  return user;
}

export async function userProducts(userId: string): Promise<string[]> {
  const rows = await sql<{ product_id: string }>(
    "select product_id from enrollments where user_id = $1 and status = 'active'",
    [userId],
  );
  return rows.map((r) => r.product_id);
}
