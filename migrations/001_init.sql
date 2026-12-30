-- CleanBid application schema (PostgreSQL / PGlite compatible)
-- Additive only. Do not edit after publish; add a new migration instead.

create table if not exists users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  display_name text not null,
  role text not null check (role in ('owner','admin','instructor','editor','support','finance','student')),
  email_verified boolean not null default false,
  marketing_consent boolean not null default false,
  unsubscribed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists sessions (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists courses (
  id text primary key,
  slug text not null unique,
  title text not null,
  summary text not null,
  price_cents integer not null default 0,
  billing text not null default 'one_time' check (billing in ('free','one_time','monthly')),
  published boolean not null default true,
  sort_order integer not null default 0
);

create table if not exists modules (
  id text primary key,
  course_track text not null,
  number integer not null,
  title text not null,
  summary text not null,
  sort_order integer not null
);

create table if not exists lessons (
  id text primary key,
  module_id text not null references modules(id),
  slug text not null unique,
  title text not null,
  minutes integer not null default 12,
  body text not null,
  assignment text not null default '',
  knowledge_check jsonb not null default '[]'::jsonb,
  access_tier text not null check (access_tier in ('starter','essentials','professional')),
  sort_order integer not null
);

create table if not exists enrollments (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  product_id text not null,
  status text not null default 'active' check (status in ('active','revoked','expired')),
  source_order_id text,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create table if not exists lesson_progress (
  user_id text not null references users(id) on delete cascade,
  lesson_id text not null references lessons(id) on delete cascade,
  completed boolean not null default false,
  bookmarked boolean not null default false,
  last_viewed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists lesson_notes (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  lesson_id text not null references lessons(id) on delete cascade,
  body text not null,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table if not exists assignment_submissions (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  lesson_id text not null references lessons(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists exam_questions (
  id text primary key,
  course_id text not null,
  kind text not null check (kind in ('mcq','scenario','written')),
  prompt text not null,
  choices jsonb,
  correct_index integer,
  marks integer not null,
  module_number integer
);

create table if not exists exam_attempts (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  course_id text not null,
  status text not null check (status in ('in_progress','awaiting_review','passed','failed')),
  question_ids jsonb not null,
  auto_score integer,
  written_score integer,
  total_score integer,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  graded_at timestamptz
);

create table if not exists exam_answers (
  id text primary key,
  attempt_id text not null references exam_attempts(id) on delete cascade,
  question_id text not null references exam_questions(id),
  selected_index integer,
  written_text text,
  awarded_marks integer,
  unique (attempt_id, question_id)
);

create table if not exists certificates (
  id text primary key,
  public_id text not null unique,
  user_id text not null references users(id),
  course_id text not null,
  display_name text not null,
  course_title text not null,
  issued_at timestamptz not null default now(),
  status text not null default 'valid' check (status in ('valid','revoked')),
  revoked_at timestamptz,
  revoke_reason text
);

create table if not exists orders (
  id text primary key,
  user_id text references users(id),
  email text not null,
  status text not null check (status in ('pending','paid','failed','refunded','partially_refunded')),
  currency text not null default 'usd',
  subtotal_cents integer not null,
  discount_cents integer not null default 0,
  total_cents integer not null,
  coupon_code text,
  provider text not null,
  provider_ref text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create table if not exists order_items (
  id text primary key,
  order_id text not null references orders(id) on delete cascade,
  product_id text not null,
  title text not null,
  unit_cents integer not null,
  quantity integer not null default 1
);

create table if not exists coupons (
  code text primary key,
  percent_off integer,
  amount_off_cents integer,
  active boolean not null default true,
  max_redemptions integer,
  redemption_count integer not null default 0,
  expires_at timestamptz
);

create table if not exists webhook_events (
  id text primary key,
  provider text not null,
  event_type text not null,
  processed_at timestamptz not null default now()
);

create table if not exists refunds (
  id text primary key,
  order_id text not null references orders(id),
  amount_cents integer not null,
  reason text not null,
  created_by text,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id text primary key,
  email text not null,
  name text,
  source text not null,
  consent boolean not null default false,
  payload jsonb,
  created_at timestamptz not null default now()
);

create table if not exists email_log (
  id text primary key,
  sequence text not null,
  template text not null,
  to_email text not null,
  subject text not null,
  body text not null,
  status text not null default 'sandbox_logged',
  created_at timestamptz not null default now()
);

create table if not exists email_consent (
  email text primary key,
  marketing boolean not null default false,
  transactional boolean not null default true,
  unsubscribed boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists resources (
  id text primary key,
  slug text not null unique,
  title text not null,
  description text not null,
  tier text not null check (tier in ('free','premium')),
  format text not null,
  filename text not null,
  legal_draft boolean not null default false,
  body text
);

create table if not exists blog_posts (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null,
  body text not null,
  published boolean not null default true,
  published_at timestamptz not null default now()
);

create table if not exists applications (
  id text primary key,
  kind text not null check (kind in ('scholarship','financial_assistance','contact')),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists support_tickets (
  id text primary key,
  user_id text references users(id),
  email text not null,
  subject text not null,
  body text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists tool_saves (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  tool_slug text not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists quiz_results (
  id text primary key,
  email text,
  answers jsonb not null,
  recommendation text not null,
  scores jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists promotions (
  id text primary key,
  title text not null,
  body text not null,
  active boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists settings (
  key text primary key,
  value text not null
);

create table if not exists audit_logs (
  id text primary key,
  actor_id text,
  action text not null,
  entity text not null,
  entity_id text,
  detail text,
  created_at timestamptz not null default now()
);

create table if not exists verify_attempts (
  id text primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_sessions_user on sessions(user_id);
create index if not exists idx_enrollments_user on enrollments(user_id);
create index if not exists idx_progress_user on lesson_progress(user_id);
create index if not exists idx_orders_email on orders(email);
create index if not exists idx_orders_user on orders(user_id);
create index if not exists idx_certificates_public on certificates(public_id);
create index if not exists idx_exam_attempts_user on exam_attempts(user_id);
create index if not exists idx_leads_email on leads(email);
create index if not exists idx_email_log_created on email_log(created_at);
create index if not exists idx_audit_created on audit_logs(created_at);
create index if not exists idx_verify_ip on verify_attempts(ip_hash, created_at);
