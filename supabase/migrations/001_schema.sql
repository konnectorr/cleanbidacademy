-- CleanBid Supabase schema. Apply in a Supabase project when production credentials exist.
-- Local staging uses migrations/001_init.sql via PGlite or DATABASE_URL.

create extension if not exists pgcrypto;

create table if not exists public.users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  display_name text not null,
  role text not null check (role in ('owner','admin','instructor','editor','support','finance','student')),
  marketing_consent boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  id text primary key,
  user_id text not null references public.users(id) on delete cascade,
  product_id text not null,
  status text not null default 'active',
  unique (user_id, product_id)
);

create table if not exists public.certificates (
  id text primary key,
  public_id text not null unique,
  user_id text not null references public.users(id),
  course_id text not null,
  display_name text not null,
  course_title text not null,
  status text not null default 'valid',
  issued_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  user_id text references public.users(id),
  email text not null,
  status text not null,
  total_cents integer not null,
  created_at timestamptz not null default now()
);

create table if not exists public.webhook_events (
  id text primary key,
  provider text not null,
  event_type text not null,
  processed_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.enrollments enable row level security;
alter table public.certificates enable row level security;
alter table public.orders enable row level security;
alter table public.webhook_events enable row level security;

create policy users_self on public.users for select using (auth.uid()::text = id);
create policy enrollments_self on public.enrollments for select using (auth.uid()::text = user_id);
create policy orders_self on public.orders for select using (auth.uid()::text = user_id);
create policy certificates_public_verify on public.certificates for select using (true);

create index if not exists enrollments_user_idx on public.enrollments(user_id);
create index if not exists certificates_public_idx on public.certificates(public_id);
create index if not exists orders_email_idx on public.orders(email);
