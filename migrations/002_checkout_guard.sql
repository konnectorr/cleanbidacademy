alter table orders add column if not exists checkout_token_hash text;

create table if not exists form_attempts (
  id text primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_form_attempts_bucket on form_attempts(bucket, created_at);
create index if not exists idx_orders_checkout_token on orders(checkout_token_hash);
