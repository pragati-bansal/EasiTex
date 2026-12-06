-- EasiTex Editorial Publication Schema
-- Run once in the Supabase SQL Editor.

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

-- ── Articles ───────────────────────────────────────────────────────────
create table if not exists public.articles (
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

create index if not exists articles_editorial_idx
  on public.articles (published, is_featured desc, published_at desc);

create or replace function public.touch_article()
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

drop trigger if exists articles_touch on public.articles;
create trigger articles_touch
  before insert or update on public.articles
  for each row execute function public.touch_article();

-- ── Strict Row Level Security (RLS) ────────────────────────────────────
alter table public.articles enable row level security;

drop policy if exists "public reads published articles" on public.articles;
create policy "public reads published articles" on public.articles
  for select to anon, authenticated
  using (published = true);

drop policy if exists "admins read all articles" on public.articles;
create policy "admins read all articles" on public.articles
  for select to authenticated
  using (public.is_admin());

drop policy if exists "admins insert articles" on public.articles;
create policy "admins insert articles" on public.articles
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admins update articles" on public.articles;
create policy "admins update articles" on public.articles
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete articles" on public.articles;
create policy "admins delete articles" on public.articles
  for delete to authenticated
  using (public.is_admin());

-- ── Seed 6 Domain-Authentic Dispatches ─────────────────────────────────
insert into public.articles (
  slug, title, category, summary, content, cover_image_url,
  author_name, source_attribution, tags, read_time_minutes,
  is_featured, published, published_at
) values
(
  'eu-digital-product-passport-indian-exporters-lot-data',
  'Inside the EU Digital Product Passport: How Indian Apparel Exporters Are Rewiring Lot-Level Data Before 2027',
  'Regulations',
  'Under Brussels’ Ecodesign for Sustainable Products Regulation, fiber composition, chemical conformance, and Tier-2 processing logs must travel with every garment lot. Leading mills in Tiruppur and Noida are building unified data ledgers now.',
  '<p>For decades, export compliance in India’s apparel clusters operated as an end-of-line paperwork exercise: a PDF test report emailed to a European buyer two weeks after shipment, alongside a customs invoice and a generic certificate of origin. Under the European Union’s Ecodesign for Sustainable Products Regulation (ESPR), that retrospective model is ending.</p><p>As the European Commission finalizes the delegated act for textiles—widely expected to anchor Digital Product Passport (DPP) requirements between 2027 and 2028—exporters shipping into Rotterdam, Hamburg, and Antwerp will be required to bind machine-readable sustainability records directly to each batch via QR or NFC data carriers.</p><h2>What the textile passport actually demands</h2><p>Contrary to early industry speculation, the passport does not require real-time IoT sensors on every loom. Instead, it enforces structured, verifiable disclosure across five core domains: exact fibre composition and recycled content share, country of ginning, spinning, and dyeing, restricted-substance compliance, durability metrics, and verified carbon intensity.</p><blockquote>“The bottleneck for Indian mills is rarely that the data doesn’t exist—it’s that the spinning lot number sits in ERP, the dye recipe sits in a dyehouse binder, and the OEKO-TEX certificate sits in a compliance manager’s inbox.”</blockquote><h2>Rewiring Tier-1 and Tier-2 handoffs</h2><p>In Tiruppur, vertical knitwear exporters supplying German and Nordic retailers have begun assigning persistent batch identifiers at the yarn-procurement stage. Rather than reconciling transaction certificates quarterly, compliance teams link incoming ginning declarations, ZDHC InCheck chemical logs, and wastewater treatment records to a single SKU lot ledger.</p>',
  '/images/panoramic-looms.jpg',
  'Meera Subramanian',
  'EasiTex Brussels & Tiruppur Bureau',
  array['EU ESPR', 'Digital Product Passport', 'Exports', 'Traceability'],
  7,
  true,
  true,
  '2026-12-03T06:00:00Z'
),
(
  'decarbonizing-wet-processing-tiruppur-surat-solar-steam-zld',
  'Decarbonizing Wet Processing in Tiruppur and Surat: Solar Steam, Heat Recovery, and the Economics of ZLD',
  'Sustainability',
  'Dyeing and finishing consume more than half of a textile mill’s thermal energy. Across Tamil Nadu and Gujarat, cluster operators are pairing wind-solar wheeling with heat exchangers to slash Scope 1 emissions.',
  '<p>Spinning mills in southern India have steadily shifted toward captive wind and solar electricity over the past decade, driven largely by industrial tariff economics. Yet for integrated textile exporters, the hardest emissions to abate sit in the dyehouse—where coal- and lignite-fired boilers generate low-to-medium pressure steam around the clock.</p><h2>Waste-heat recovery pays back fastest</h2><p>Engineering audits across 34 Zero Liquid Discharge (ZLD) processing units in Tiruppur and Erode indicate that effluent heat recovery remains the lowest-hanging capital intervention. Hot dye-bath discharge leaving jet dyeing machines at 85°C to 95°C can preheat incoming reverse-osmosis permeate water, cutting boiler fuel consumption by 18 to 22 percent.</p>',
  '/images/panoramic-cotton.jpg',
  'Rohan Deshmukh',
  'EasiTex Industrial Energy Desk',
  array['Decarbonization', 'Tiruppur', 'Surat', 'ZLD', 'Scope 1'],
  8,
  false,
  true,
  '2026-12-01T08:30:00Z'
),
(
  'consolidating-oekotex-gots-zdhc-chain-of-custody-audits',
  'Consolidating OEKO-TEX, GOTS, and ZDHC Audits as European Buyers Tighten Chain-of-Custody Rules',
  'Certifications',
  'Audit fatigue is costing mid-sized Indian mills weeks of management capacity each quarter. Compliance leads are mapping overlapping chemical and custody evidence into one unified calendar.',
  '<p>A typical Indian vertical textile exporter supplying five international apparel brands now undergoes between twelve and eighteen compliance assessments a year. Separate auditors arrive to inspect GOTS organic fibre mass balance, OEKO-TEX Standard 100 and STeP modules, ZDHC wastewater tests, and buyer-specific Restricted Substance Lists (RSLs).</p><h2>Building a unified evidence matrix</h2><p>Rather than treating each certification as a standalone binder, top compliance teams are indexing laboratory tests and supplier declarations to a single canonical chemical and material register.</p>',
  '/images/panoramic-inspection.jpg',
  'Ananya Krishnan',
  'EasiTex Compliance Desk',
  array['GOTS', 'OEKO-TEX', 'ZDHC', 'PFAS', 'Chain of Custody'],
  6,
  false,
  true,
  '2026-11-27T07:15:00Z'
),
(
  'chemical-vs-mechanical-recycling-poly-cotton-pilot-benchmarks',
  'Chemical vs. Mechanical Recycling for Poly-Cotton Blends: New Yield Benchmarks from Global Pilot Lines',
  'Research',
  'Post-consumer poly-cotton blends remain the toughest barrier to fibre-to-fibre circularity. Comparative pilot trials show where solvent separation justifies its energy footprint—and where mechanical shredding still wins.',
  '<p>More than half of global apparel waste consists of intimate blends—principally 65/35 and 50/50 polyester-cotton fabrics that defeat conventional mechanical recycling. While mechanical garnetting in hubs like Panipat produces serviceable coarse yarns, fibre staple length drops sharply to 14–18 millimetres.</p><h2>Solvent pulping vs. hydrothermal depolymerization</h2><p>Chemical recyclers split into two primary camps when processing poly-cotton waste: dissolving the cellulose fraction into regenerated man-made cellulosic pulp, or selectively depolymerizing the polyester component via hydrothermal glycolysis.</p>',
  '/images/circular-fiber-research.svg',
  'Dr. Arvind Natarajan',
  'EasiTex Material Science Desk',
  array['Circularity', 'Poly-Cotton', 'LCA', 'Chemical Recycling'],
  7,
  false,
  true,
  '2026-11-22T09:00:00Z'
),
(
  'isotopic-fingerprinting-erp-lot-graphs-organic-cotton-traceability',
  'Isotopic Fingerprinting and ERP Lot Graphs: Closing the Traceability Gap in Organic Cotton',
  'Technology',
  'Paper transaction certificates alone no longer satisfy customs or brand risk teams. Combining oxygen-hydrogen isotope verification with mass-balance ERP graphs is curbing mislabeled fibre claims.',
  '<p>Following high-profile customs detentions and regulatory scrutiny over forced-labor and organic-origin claims, global apparel buyers have concluded that paper-based chain-of-custody certificates are vulnerable to substitution at the ginning and spinning tiers.</p><h2>Forensic origin meets digital mass balance</h2><p>Stable isotope ratio analysis—measuring naturally occurring ratios of oxygen-18, deuterium, and carbon-13 locked inside cotton cellulose—can verify whether a yarn cone genuinely originated in Saurashtra rather than an undisclosed third-party region.</p>',
  '/images/supply-chain-traceability.svg',
  'Priya Nair',
  'EasiTex Traceability Desk',
  array['Traceability', 'Isotopic Testing', 'NIR Spectroscopy', 'Organic Cotton'],
  6,
  false,
  true,
  '2026-11-17T10:00:00Z'
),
(
  'verified-low-carbon-yarn-reshaping-global-sourcing-contracts',
  'Trade Realignment and Mill Margins: Why Verified Low-Carbon Yarn Is Reshaping Global Sourcing Contracts',
  'Textile Industry',
  'As UK and EU retailers consolidate vendor rosters under stricter trade and sustainability rules, mills with audited environmental baselines are winning multi-year capacity commitments.',
  '<p>Across India’s spinning and apparel export corridors, the spread between commodity yarn suppliers and compliance-verified mills has widened sharply over the past four quarters. European and UK sourcing directors are concentrating order volume into fewer, vertically integrated partners.</p><h2>From price-per-kilogram to verified carbon intensity</h2><p>Procurement tenders from major European retailers increasingly score suppliers on verified renewable electricity share, ZDHC chemical conformance, and batch-level traceability readiness.</p>',
  '/images/global-textile-shift.svg',
  'Vikramaditya Rao',
  'EasiTex Markets Desk',
  array['Sourcing', 'Trade', 'CSDDD', 'Mill Margins', 'India Exports'],
  5,
  false,
  true,
  '2026-11-10T06:45:00Z'
)
on conflict (slug) do nothing;

-- After creating your admin user under Authentication -> Users, grant access:
-- insert into public.admins (user_id) values ('PASTE-USER-UUID-HERE');

-- ── Blueprints ─────────────────────────────────────────────────────────
create table if not exists public.blueprints (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null default 'Regulations',
  format text not null default 'PDF',
  pages text not null default '20 pages',
  highlights text[] not null default '{}',
  file_url text check (file_url is null or file_url ~* '^https://'),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.blueprints enable row level security;

drop policy if exists "public reads published blueprints" on public.blueprints;
create policy "public reads published blueprints" on public.blueprints
  for select to anon, authenticated using (published = true);

drop policy if exists "admins manage blueprints" on public.blueprints;
create policy "admins manage blueprints" on public.blueprints
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ── Inquiries (demo requests, blueprint downloads, newsletter) ──────────
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('newsletter', 'demo', 'blueprint')),
  name text check (name is null or char_length(name) <= 120),
  email text not null check (char_length(email) between 5 and 254),
  company text check (company is null or char_length(company) <= 160),
  message text check (message is null or char_length(message) <= 2000),
  created_at timestamptz not null default now()
);

create unique index if not exists inquiries_newsletter_email_uq
  on public.inquiries (lower(email)) where kind = 'newsletter';

alter table public.inquiries enable row level security;

drop policy if exists "anyone can submit inquiries" on public.inquiries;
create policy "anyone can submit inquiries" on public.inquiries
  for insert to anon, authenticated with check (kind in ('newsletter', 'demo', 'blueprint'));

drop policy if exists "admins read inquiries" on public.inquiries;
create policy "admins read inquiries" on public.inquiries
  for select to authenticated using (public.is_admin());

drop policy if exists "admins delete inquiries" on public.inquiries;
create policy "admins delete inquiries" on public.inquiries
  for delete to authenticated using (public.is_admin());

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
