-- EasiTex Platform Schema (Hardened Production Schema — Zero Seed/Dummy Data)
-- Run in the Supabase SQL Editor.

create extension if not exists pgcrypto;

-- ── Admins ─────────────────────────────────────────────────────────────
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon;
grant select on public.admins to authenticated;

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
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "admins can read own row" on public.admins;
create policy "admins can read own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ── EasiTex Original Blog Posts (`easitex_posts`) ──────────────────────
create table if not exists public.easitex_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 220),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  summary text not null check (char_length(summary) between 10 and 500),
  content text not null check (char_length(content) between 1 and 200000),
  cover_image_url text check (
    cover_image_url is null
    or cover_image_url ~* '^https://'
    or (cover_image_url ~ '^/images/[a-zA-Z0-9._-]+$' and cover_image_url !~ '\.\.')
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
  author_name text not null default 'EasiTex Editorial Desk' check (char_length(author_name) between 1 and 120),
  source_attribution text check (source_attribution is null or char_length(source_attribution) <= 160),
  tags text[] not null default '{}' check (array_length(tags, 1) is null or array_length(tags, 1) <= 20),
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
set search_path = public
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
revoke insert, update, delete on public.easitex_posts from anon;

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
  email text not null check (
    char_length(email) between 5 and 254
    and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
  ),
  source text not null default 'footer' check (source in ('web', 'footer', 'newsletter', 'api')),
  created_at timestamptz not null default now()
);

create unique index if not exists subscribers_email_uq
  on public.subscribers (lower(email));

alter table public.subscribers enable row level security;
revoke select, update, delete on public.subscribers from anon;

drop policy if exists "anyone can subscribe" on public.subscribers;
create policy "anyone can subscribe" on public.subscribers
  for insert to anon, authenticated
  with check (
    char_length(email) between 5 and 254
    and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
    and source in ('web', 'footer', 'newsletter', 'api')
  );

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
  source_name text not null check (char_length(source_name) between 1 and 120),
  source_url text not null unique check (
    source_url ~* '^https?://' and char_length(source_url) between 8 and 500
  ),
  category text not null check (
    category in ('Regulations', 'Sustainability', 'Certifications', 'Textile Industry')
  ),
  feed_target text not null default 'wire' check (feed_target in ('wire', 'owner')),
  published_at timestamptz not null default now(),
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists external_news_approved_idx
  on public.external_news (is_approved, published_at desc);

alter table public.external_news enable row level security;
revoke insert, update, delete on public.external_news from anon;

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
  verification_id text not null unique check (char_length(verification_id) between 8 and 64),
  sku_name text not null check (char_length(sku_name) between 1 and 120),
  mill_name text not null check (char_length(mill_name) between 1 and 120),
  total_score integer not null check (total_score between 0 and 100),
  grade text not null check (grade in ('A', 'B', 'C', 'D')),
  verdict text not null check (char_length(verdict) between 1 and 200),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  created_at timestamptz not null default now()
);

alter table public.sustainability_assessments enable row level security;
revoke select, update, delete on public.sustainability_assessments from anon;

drop policy if exists "anyone can submit assessment" on public.sustainability_assessments;
create policy "anyone can submit assessment" on public.sustainability_assessments
  for insert to anon, authenticated
  with check (
    char_length(verification_id) between 8 and 64
    and char_length(sku_name) between 1 and 120
    and char_length(mill_name) between 1 and 120
    and total_score between 0 and 100
    and grade in ('A', 'B', 'C', 'D')
    and char_length(verdict) between 1 and 200
    and jsonb_typeof(payload) = 'object'
  );

drop policy if exists "admins read assessments" on public.sustainability_assessments;
create policy "admins read assessments" on public.sustainability_assessments
  for select to authenticated
  using (public.is_admin());

-- ── RSS Feed Sources (`rss_feeds`, managed via /admin) ─────────────────
create table if not exists public.rss_feeds (
  id uuid primary key default gen_random_uuid(),
  label text not null check (char_length(label) between 2 and 120),
  default_source_name text not null check (char_length(default_source_name) between 2 and 100),
  url text not null unique check (url ~* '^https?://' and char_length(url) between 8 and 500),
  feed_target text not null default 'wire' check (feed_target in ('wire', 'owner')),
  is_google_news boolean not null default false,
  is_active boolean not null default true,
  skip_keyword_filter boolean not null default false,
  last_synced_at timestamptz,
  last_status text,
  last_item_count integer not null default 0 check (last_item_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists rss_feeds_active_idx
  on public.rss_feeds (is_active, created_at asc);

alter table public.rss_feeds enable row level security;
-- Least privilege: anon can read only public active-feed config columns, never operational status/errors.
revoke all on public.rss_feeds from anon;
grant select (id, label, default_source_name, url, feed_target, is_google_news, is_active, skip_keyword_filter, created_at)
  on public.rss_feeds to anon;
grant select, insert, update, delete on public.rss_feeds to authenticated;

drop policy if exists "public reads active rss_feeds" on public.rss_feeds;
create policy "public reads active rss_feeds" on public.rss_feeds
  for select to anon, authenticated
  using (is_active = true);

drop policy if exists "admins read all rss_feeds" on public.rss_feeds;
create policy "admins read all rss_feeds" on public.rss_feeds
  for select to authenticated
  using (public.is_admin());

drop policy if exists "admins insert rss_feeds" on public.rss_feeds;
create policy "admins insert rss_feeds" on public.rss_feeds
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admins update rss_feeds" on public.rss_feeds;
create policy "admins update rss_feeds" on public.rss_feeds
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete rss_feeds" on public.rss_feeds;
create policy "admins delete rss_feeds" on public.rss_feeds
  for delete to authenticated
  using (public.is_admin());

insert into public.rss_feeds (label, default_source_name, url, is_google_news, is_active, skip_keyword_filter)
values
  (
    'Google News — Global Textile Compliance & DPP',
    'Google News Textile Compliance',
    'https://news.google.com/rss/search?q=("textile"+OR+"apparel"+OR+"garment")+("Digital+Product+Passport"+OR+"ESPR"+OR+"ZDHC"+OR+"compliance"+OR+"traceability")+when:3d&hl=en-US&gl=US&ceid=US:en',
    true,
    true,
    false
  ),
  (
    'Google News — Sustainable Materials & Circularity',
    'Google News Sustainable Materials',
    'https://news.google.com/rss/search?q=("sustainable+textile"+OR+"organic+cotton"+OR+"recycled+polyester"+OR+"textile+decarbonization"+OR+"GOTS"+OR+("GRS"+AND+"textile"))+when:3d&hl=en-US&gl=US&ceid=US:en',
    true,
    true,
    false
  ),
  (
    'Google News — India Textile & Apparel Exports',
    'Google News India Textiles',
    'https://news.google.com/rss/search?q=("Indian+textile"+OR+"apparel+exports"+OR+"Tiruppur"+OR+"Surat+textile")+("sustainability"+OR+"EU"+OR+"compliance"+OR+"mills")+when:3d&hl=en-IN&gl=IN&ceid=IN:en',
    true,
    true,
    false
  ),
  (
    'The Indian Textile Journal',
    'The Indian Textile Journal',
    'https://indiantextilejournal.com/feed/',
    false,
    true,
    false
  ),
  (
    'Textile South Asia',
    'Textile South Asia',
    'https://textilesouthasia.com/feed/',
    false,
    true,
    false
  ),
  (
    'Apparel Views',
    'Apparel Views',
    'https://www.apparelviews.com/feed/',
    false,
    true,
    false
  )
on conflict (url) do nothing;
