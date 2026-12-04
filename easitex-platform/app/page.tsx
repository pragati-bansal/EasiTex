import Link from 'next/link';
import ComplianceDashboardPreview from '@/components/ComplianceDashboardPreview';
import IndustryApplications from '@/components/IndustryApplications';
import InquiryForm from '@/components/InquiryForm';
import MagazineKnowledgeHub from '@/components/MagazineKnowledgeHub';
import { getPublishedArticles } from '@/lib/articles';

export const dynamic = 'force-dynamic';

const VALUE_PILLARS = [
  {
    code: '01',
    title: 'Regulatory Certainty',
    body: 'Translate Brussels ESPR mandates, CBAM, and buyer Restricted Substance Lists into structured mill-level data fields.',
  },
  {
    code: '02',
    title: 'Authoritative Intelligence',
    body: 'Independent reporting, cluster benchmarks, and implementation blueprints built specifically for textile compliance teams.',
  },
  {
    code: '03',
    title: 'Verified Material Proof',
    body: 'Connect ERP lot custody with next-phase handheld spectroscopic verification and primary facility LCA accounting.',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Connect Material & Supply-Chain Data',
    body: 'Ingest yarn lot records, dyehouse chemical SDS logs, captive renewable power wheeling, and Tier-2 job-worker declarations.',
  },
  {
    step: '02',
    title: 'Map Regulatory & Sustainability Rules',
    body: 'Crosswalk incoming records automatically against EU Digital Product Passports, ZDHC MRSL v3.1, GOTS 7.0, and buyer RSLs.',
  },
  {
    step: '03',
    title: 'Turn Intelligence into Verified Export Decisions',
    body: 'Generate machine-readable passport payloads, flag missing lot evidence early, and prove primary carbon intensity to buyers.',
  },
];

const FRAMEWORKS = [
  'EU ESPR / DPP',
  'ZDHC MRSL v3.1',
  'GOTS 7.0',
  'GRS 4.0',
  'OEKO-TEX STeP',
  'ISO 14040 LCA',
];

export default async function HomePage() {
  const articles = await getPublishedArticles();

  return (
    <>
      {/* 1. IMMERSIVE FULL-WIDTH EDITORIAL HERO (#FAF9F5) */}
      <section className="border-b border-rule bg-ivory pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Global B2B Textile Sustainability Intelligence Platform
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.06] tracking-editorial text-ink sm:text-6xl lg:text-[4rem]">
              Making the Textile Industry More Transparent, Compliant and Sustainable.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.7] text-charcoal sm:text-lg">
              EasiTex bridges AI-powered compliance SaaS, an industry-grade Knowledge Hub, and next-phase Climate-Tech material verification—built for mills, exporters, and global apparel brands.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/solutions"
                className="bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
              >
                Explore EasiTex
              </Link>
              <Link
                href="#demo"
                className="border border-ink bg-paper px-6 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
              >
                Request Demo
              </Link>
            </div>
          </div>

          {/* Full-Width Layered Architectural Textile Mill Frame */}
          <div className="mt-12 border border-rule bg-paper p-2 sm:mt-14 sm:p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-textile-mill.svg"
              alt="EasiTex architectural textile weave, EU ESPR regulatory schematic, and NIR spectral verification"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. TYPOGRAPHY-LED POSITIONING BAND (#b0deb6 Muted Sage) */}
      <section className="border-b border-ink/15 bg-sage py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              The Intelligence Mandate
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.15] tracking-editorial text-ink sm:text-5xl">
              Replacing fragmented compliance spreadsheets with a single verified system of textile intelligence.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 border-t border-ink/20 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/20">
            {VALUE_PILLARS.map((item, idx) => (
              <div
                key={item.code}
                className={
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                      ? 'md:px-8'
                      : 'md:pl-8'
                }
              >
                <span className="font-serif text-2xl font-bold text-forest">{item.code}</span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-ink/85">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SOLUTIONS — ASYMMETRICAL BENTO GRID (#FFFFFF) */}
      <section className="border-b border-rule bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Core Solutions Architecture
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
                Built for every layer of export readiness
              </h2>
            </div>
            <Link
              href="/solutions"
              className="text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
            >
              View All Solutions →
            </Link>
          </div>

          {/* 12-Column Asymmetrical Bento Grid */}
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Large Featured Tile */}
            <Link
              href="/compliance-saas"
              className="group flex flex-col justify-between border border-rule bg-ivory p-8 transition-colors hover:border-forest lg:col-span-5 lg:row-span-2"
            >
              <div>
                <span className="inline-block border border-forest/30 bg-sagemist px-3 py-1 text-[10px] font-semibold tracking-micro uppercase text-forest">
                  Core SaaS · Live
                </span>
                <h3 className="mt-5 font-serif text-3xl font-bold leading-tight text-ink group-hover:text-forest">
                  Compliance SaaS &amp; Regulatory Readiness
                </h3>
                <p className="mt-4 text-sm leading-[1.7] text-charcoal">
                  Unify EU Digital Product Passport (ESPR) schemas, ZDHC MRSL v3.1 chemical logs, and multi-buyer audit readiness scoring in one automated compliance workspace.
                </p>
                <ul className="mt-6 space-y-2 border-t border-rule pt-5 text-xs font-medium text-charcoal">
                  <li>• Automated SKU &amp; lot gap diagnostics</li>
                  <li>• Machine-readable GS1 Digital Link export</li>
                  <li>• Consolidated GOTS, OEKO-TEX &amp; RSL matrix</li>
                </ul>
              </div>
              <span className="mt-8 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                Explore Compliance SaaS →
              </span>
            </Link>

            {/* Tall Tile */}
            <Link
              href="/solutions#traceability"
              className="group flex flex-col justify-between border border-rule bg-sagemist p-7 transition-colors hover:border-forest lg:col-span-3 lg:row-span-2"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  Chain of Custody
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-ink group-hover:text-forest">
                  Supply-Chain Traceability
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-charcoal">
                  Lot-level fibre-to-garment mapping linking incoming cotton bales, spinning yields, and wet-processing batches with automated mass-balance reconciliation.
                </p>
              </div>
              <div className="mt-8 border-t border-ink/15 pt-4">
                <p className="text-[11px] font-semibold tracking-micro uppercase text-muted">
                  Ginning → Spinning → Dyehouse → Export
                </p>
                <span className="mt-3 inline-block text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                  Traceability Architecture →
                </span>
              </div>
            </Link>

            {/* Standard Tile 1 */}
            <Link
              href="/climate-tech"
              className="group flex flex-col justify-between border border-rule bg-paper p-7 transition-colors hover:border-forest lg:col-span-4"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                  Next-Phase R&amp;D
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink group-hover:text-forest">
                  Climate-Tech Innovation
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Portable near-infrared (NIR) fibre verification paired with primary mill Life Cycle Assessment (LCA) accounting.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                View R&amp;D Roadmap →
              </span>
            </Link>

            {/* Standard Tile 2 */}
            <Link
              href="/blueprints"
              className="group flex flex-col justify-between border border-rule bg-paper p-7 transition-colors hover:border-forest lg:col-span-4"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                  Practical Playbooks
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink group-hover:text-forest">
                  Material Intelligence &amp; Blueprints
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Field-tested ZLD decarbonization playbooks, EU DPP data maps, and chemical inventory checklists ready for shop-floor rollout.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                Access Blueprints →
              </span>
            </Link>

            {/* Wide Tile */}
            <Link
              href="/solutions#sourcing"
              className="group flex flex-col justify-between gap-4 border border-rule bg-ivory p-7 transition-colors hover:border-forest md:flex-row md:items-center lg:col-span-12"
            >
              <div className="max-w-3xl">
                <span className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  Enterprise Governance
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink group-hover:text-forest">
                  Global Buyer &amp; Sourcing Alignment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  Standardized ESG disclosures across Tier-1 to Tier-3 facilities—enabling global apparel brands and buying houses to benchmark verified low-carbon suppliers.
                </p>
              </div>
              <span className="shrink-0 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                Explore Sourcing Alignment →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW EASITEX WORKS + PRODUCT INTERFACE SHOWCASE (#FAF9F5) */}
      <section className="border-b border-rule bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Operational Workflow
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              How EasiTex turns mill records into export proof
            </h2>
          </div>

          <div className="mt-10 grid gap-8 border-y border-rule py-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-rule">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className={
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }
              >
                <span className="font-serif text-2xl font-bold text-forest">{stage.step}.</span>
                <h3 className="mt-2 font-serif text-xl font-bold text-ink">{stage.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{stage.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <ComplianceDashboardPreview />
          </div>
        </div>
      </section>

      {/* 5. GLOBAL INDUSTRY APPLICATIONS (#FFFFFF) */}
      <section className="border-b border-rule bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Global Value Chain Coverage
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Designed for every participant in sustainable textiles
            </h2>
          </div>

          <IndustryApplications />
        </div>
      </section>

      {/* 6. MAGAZINE-STYLE KNOWLEDGE HUB (#E8F3EA Dynamic Supabase Feed) */}
      <section className="border-b border-rule bg-sagemist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <MagazineKnowledgeHub articles={articles} />
        </div>
      </section>

      {/* 7. INTERNATIONAL CREDIBILITY, STANDARDS & CLOSING CTA (#FAF9F5 + #b0deb6) */}
      <section className="border-b border-rule bg-ivory py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Standards &amp; Regulatory Alignment
              </p>
              <p className="mt-1 font-serif text-xl font-bold text-ink">
                Built around global textile compliance frameworks &amp; Indian manufacturing clusters
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {FRAMEWORKS.map((fw) => (
                <span
                  key={fw}
                  className="border border-rule bg-paper px-3.5 py-2 text-xs font-semibold tracking-micro uppercase text-ink"
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="bg-sage py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-2">
          <div className="border border-ink/15 bg-paper p-7 sm:p-10">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Enterprise Demo &amp; Readiness Diagnostic
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
              Prepare your supply chain for 2027 EU &amp; global mandates
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Request a tailored walkthrough of EasiTex Compliance SaaS, lot-level DPP readiness, and cluster pilot deployments.
            </p>
            <div className="mt-6">
              <InquiryForm kind="demo" />
            </div>
          </div>

          <div className="flex flex-col justify-between border border-ink/15 bg-paper p-7 sm:p-10">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Weekly Industry Intelligence
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
                Receive regulatory dispatches &amp; technical blueprints
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Stay informed on ESPR delegated acts, Tiruppur &amp; Surat decarbonization economics, and certification updates—or syndicate directly via{' '}
                <a href="/rss.xml" className="font-semibold text-forest underline">
                  /rss.xml
                </a>
                .
              </p>
            </div>
            <div className="mt-8 border border-rule bg-ivory p-6">
              <InquiryForm kind="newsletter" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
