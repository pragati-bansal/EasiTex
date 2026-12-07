-- EasiTex Platform Schema (Clean Production Schema — Zero Seed/Dummy Data)
-- Run in the Supabase SQL Editor.

create extension if not exists pgcrypto;

-- ── Admins ─────────────────────────────────────────────────────────────
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins can read own row" on public.admins;
create policy "admins can read own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ── EasiTex Original Blog Posts (`easitex_posts`) ──────────────────────
create table if not exists public.easitex_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 220),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  summary text not null check (char_length(summary) between 10 and 500),
  content text not null,
  cover_image_url text check (
    cover_image_url is null
    or cover_image_url ~* '^https://'
    or cover_image_url ~ '^/images/[a-zA-Z0-9._-]+$'
  ),
  category text not null check (
    category in (
      'Textile Industry',
      'Sustainability',
      'Regulations',
      'Certifications',
      'Research',
      'Technology'
    )
  ),
  author_name text not null default 'EasiTex Editorial Desk',
  source_attribution text,
  tags text[] not null default '{}',
  read_time_minutes integer not null default 5 check (read_time_minutes between 1 and 120),
  is_featured boolean not null default false,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists easitex_posts_editorial_idx
  on public.easitex_posts (published, is_featured desc, published_at desc);

create or replace function public.touch_easitex_post()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end
$$;

drop trigger if exists easitex_posts_touch on public.easitex_posts;
create trigger easitex_posts_touch
  before insert or update on public.easitex_posts
  for each row execute function public.touch_easitex_post();

alter table public.easitex_posts enable row level security;

drop policy if exists "public reads published easitex_posts" on public.easitex_posts;
create policy "public reads published easitex_posts" on public.easitex_posts
  for select to anon, authenticated
  using (published = true);

drop policy if exists "admins read all easitex_posts" on public.easitex_posts;
create policy "admins read all easitex_posts" on public.easitex_posts
  for select to authenticated
  using (public.is_admin());

drop policy if exists "admins insert easitex_posts" on public.easitex_posts;
create policy "admins insert easitex_posts" on public.easitex_posts
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admins update easitex_posts" on public.easitex_posts;
create policy "admins update easitex_posts" on public.easitex_posts
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete easitex_posts" on public.easitex_posts;
create policy "admins delete easitex_posts" on public.easitex_posts
  for delete to authenticated
  using (public.is_admin());

-- After creating your admin user under Authentication -> Users, grant access:
-- insert into public.admins (user_id) values ('PASTE-USER-UUID-HERE');

-- ── Subscribers (email briefing subscriptions) ─────────────────────────
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 5 and 254),
  source text not null default 'footer',
  created_at timestamptz not null default now()
);

create unique index if not exists subscribers_email_uq
  on public.subscribers (lower(email));

alter table public.subscribers enable row level security;

drop policy if exists "anyone can subscribe" on public.subscribers;
create policy "anyone can subscribe" on public.subscribers
  for insert to anon, authenticated with check (char_length(email) between 5 and 254);

drop policy if exists "admins read subscribers" on public.subscribers;
create policy "admins read subscribers" on public.subscribers
  for select to authenticated using (public.is_admin());

drop policy if exists "admins delete subscribers" on public.subscribers;
create policy "admins delete subscribers" on public.subscribers
  for delete to authenticated using (public.is_admin());

-- ── External News Wire (Curated Aggregator Metadata Only) ──────────────
create table if not exists public.external_news (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 300),
  source_name text not null,
  source_url text not null unique check (source_url ~* '^https?://'),
  category text not null check (
    category in ('Regulations', 'Sustainability', 'Certifications', 'Textile Industry')
  ),
  published_at timestamptz not null default now(),
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists external_news_approved_idx
  on public.external_news (is_approved, published_at desc);

alter table public.external_news enable row level security;

drop policy if exists "public reads approved external news" on public.external_news;
create policy "public reads approved external news" on public.external_news
  for select to anon, authenticated
  using (is_approved = true);

drop policy if exists "admins read all external news" on public.external_news;
create policy "admins read all external news" on public.external_news
  for select to authenticated
  using (public.is_admin());

drop policy if exists "admins insert external news" on public.external_news;
create policy "admins insert external news" on public.external_news
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admins update external news" on public.external_news;
create policy "admins update external news" on public.external_news
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete external news" on public.external_news;
create policy "admins delete external news" on public.external_news
  for delete to authenticated
  using (public.is_admin());

-- ── Sustainability & EU Compliance Assessments ─────────────────────────
create table if not exists public.sustainability_assessments (
  id uuid primary key default gen_random_uuid(),
  verification_id text not null unique,
  sku_name text not null,
  mill_name text not null,
  total_score integer not null check (total_score between 0 and 100),
  grade text not null check (grade in ('A', 'B', 'C', 'D')),
  verdict text not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.sustainability_assessments enable row level security;

drop policy if exists "anyone can submit assessment" on public.sustainability_assessments;
create policy "anyone can submit assessment" on public.sustainability_assessments
  for insert to anon, authenticated
  with check (total_score between 0 and 100 and grade in ('A', 'B', 'C', 'D'));

drop policy if exists "admins read assessments" on public.sustainability_assessments;
create policy "admins read assessments" on public.sustainability_assessments
  for select to authenticated
  using (public.is_admin());
