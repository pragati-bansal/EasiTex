# EasiTex — Textile Sustainability Intelligence Layer

A multi-page B2B SaaS & Intelligence platform for the global and Indian sustainable textile industry (`www.easitex.online`), featuring a curated New York Times–inspired 5-article editorial section in the middle of the homepage.

## Run Locally

1. Navigate to the app directory:
   ```powershell
   cd easitex-platform
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. *(Optional at first)* Copy `.env.example` to `.env.local` and fill in your Supabase URL and anon key. Without Supabase credentials, the site renders the 6 built-in editorial articles and blueprints immediately.
4. Start the development server:
   ```powershell
   npm run dev
   ```
5. Open `http://localhost:3000`.

## Routes

- `/` — Modern B2B Hero, curated middle 5-article NYT-style Editorial Briefing section, Three Pillars overview, and Compliance Demo / Briefing CTA
- `/knowledge-hub` — Full searchable article & research library with category filters
- `/article/[slug]` — Long-form article detail page with sanitized HTML/Markdown, tags, share button, and related articles
- `/compliance-saas` — AI compliance intelligence, EU DPP & global audit readiness modules, and demo request form
- `/climate-tech` — R&D roadmap for handheld NIR material verification, digital traceability, and primary LCA
- `/blueprints` — Downloadable sustainability blueprints & audit checklists with lead-capture modal
- `/about` — Mission, Indian textile cluster coverage, and contact form
- `/rss.xml` — Dynamic RSS 2.0 feed of the latest 20 published articles
- `/admin` — Supabase Auth-protected Editorial Publishing Desk

## Set Up Supabase

1. Run `supabase/schema.sql` in the Supabase SQL Editor (creates `admins`, `articles`, `blueprints`, `inquiries`, strict RLS policies, and 6 seed articles).
2. Create an editorial user under **Authentication → Users**.
3. Grant publishing access:
   ```sql
   insert into public.admins (user_id) values ('<USER-UUID>');
   ```
4. Sign in at `/admin`.
