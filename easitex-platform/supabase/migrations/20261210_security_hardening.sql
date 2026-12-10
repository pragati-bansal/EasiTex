-- Security Hardening Migration (Idempotent)
-- Run in the Supabase SQL Editor on existing databases.

-- 1. Restrict is_admin() execution to authenticated users only
revoke all on function public.is_admin() from public;
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

-- 2. Lock search_path on trigger function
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

-- 3. Enforce RLS + least-privilege table/column grants across all tables
alter table public.admins enable row level security;
revoke all on public.admins from anon;
grant select on public.admins to authenticated;

alter table public.easitex_posts enable row level security;
revoke insert, update, delete on public.easitex_posts from anon;

alter table public.external_news enable row level security;
revoke insert, update, delete on public.external_news from anon;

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

alter table public.rss_feeds enable row level security;
revoke all on public.rss_feeds from anon;
grant select (id, label, default_source_name, url, is_google_news, is_active, skip_keyword_filter, created_at)
  on public.rss_feeds to anon;
grant select, insert, update, delete on public.rss_feeds to authenticated;
