import Link from 'next/link';
import DualNewsStream from '@/components/DualNewsStream';
import IndustryApplications from '@/components/IndustryApplications';
import MagazineKnowledgeHub from '@/components/MagazineKnowledgeHub';
import ProductRoadmapSections from '@/components/ProductRoadmapSections';
import WatchDemoButton from '@/components/WatchDemoButton';
import WireImage from '@/components/WireImage';
import { getPublishedArticles, getTextileWireNews } from '@/lib/articles';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const TEXTILE_COLLAGE = [
  {
    src: '/images/collage-handloom.jpg',
    fallback: '/images/panoramic-looms.jpg',
    alt: 'Artisan weaving natural yarn on a traditional wooden handloom',
    frameClass: 'aspect-[4/3]',
  },
  {
    src: '/images/collage-cotton.jpg',
    fallback: '/images/panoramic-cotton.jpg',
    alt: 'Raw organic cotton bolls showcasing natural unbleached fibre provenance',
    frameClass: 'aspect-[4/3]',
  },
  {
    src: '/images/collage-beaming.jpg',
    fallback: '/images/panoramic-mill.jpg',
    alt: 'Industrial textile warp beaming lines running high-density dyed yarn',
    frameClass: 'col-span-2 aspect-[16/10]',
  },
  {
    src: '/images/collage-warp.jpg',
    fallback: '/images/panoramic-inspection.jpg',
    alt: 'Hands crafting intricate woven textile motifs on stretched warp threads',
    frameClass: 'aspect-[4/3]',
  },
  {
    src: '/images/collage-garment.jpg',
    fallback: '/images/panoramic-inspection.jpg',
    alt: 'Apparel makers stitching sustainable garments on a modern textile production floor',
    frameClass: 'aspect-[4/3]',
  },
] as const;

const POSITIONING_PILLARS = [
  {
    code: '01',
    title: 'AI-Powered Compliance SaaS',
    body: 'Translate EU ESPR Digital Product Passports, ZDHC MRSL chemical logs, and buyer RSLs into structured lot-level readiness.',
  },
  {
    code: '02',
    title: 'Industry Knowledge Hub',
    body: 'Independent reporting, cluster decarbonization benchmarks, and practical certification blueprints built for textile teams.',
  },
  {
    code: '03',
    title: 'Climate-Tech Material Verification',
    body: 'Connect digital ERP mass-balance records with next-phase handheld NIR fibre screening and primary facility LCA accounting.',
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
  const [articles, wireItems] = await Promise.all([
    getPublishedArticles(),
    getTextileWireNews(6),
  ]);

  return (
    <>
      {/* 1. HERO + SPLIT EDITORIAL SHOWCASE: LEFT PHOTO COLLAGE + RIGHT LIVE WIRE (#FAF9F5) */}
      <section className="border-b border-rule bg-ivory pb-12 pt-7 sm:pb-14 sm:pt-9">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          {/* Clean Compact Hero with Breathable Editorial Leading */}
          <div className="mx-auto max-w-4xl pb-5 pt-3 text-center">
            <h1 className="mx-auto max-w-4xl py-1 font-serif text-2xl font-bold leading-[1.26] tracking-[-0.015em] text-ink sm:text-3xl md:text-4xl lg:text-[3.05rem]">
              Making the Textile Industry More Transparent, Compliant and Sustainable.
            </h1>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
              <Link
                href="/sustainability-score"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-forest px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink sm:w-auto"
              >
                Sustainability Score Calculator
              </Link>
              <Link
                href="/solutions"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-ink/15 bg-sage px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-[#111827] transition-colors hover:bg-forest hover:text-white sm:w-auto"
              >
                Explore EasiTex
              </Link>
              <WatchDemoButton label="Watch Product Demo" variant="outline" className="w-full sm:w-auto" />
            </div>
          </div>

          {/* 2-Column Editorial Spread: Compact Left Collage + Spacious Right Dispatches */}
          <div className="mt-9 grid grid-cols-1 items-start gap-8 border-t border-rule pt-9 lg:grid-cols-[270px_1fr] lg:gap-10 xl:grid-cols-[300px_1fr] xl:gap-12">
            {/* Compact Unlabelled 5-Photo Textile Collage */}
            <div className="w-full sm:max-w-sm lg:max-w-none">
              <div className="grid grid-cols-2 gap-2">
                {TEXTILE_COLLAGE.map((photo) => (
                  <div
                    key={photo.src}
                    className={`group overflow-hidden rounded-sm bg-newsprint ${photo.frameClass}`}
                  >
                    <WireImage
                      src={photo.src}
                      fallbackSrc={photo.fallback}
                      alt={photo.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Clean Editorial Blog & Industry News Stream */}
            <div className="flex min-w-0 flex-col">
              <DualNewsStream articles={articles} wireItems={wireItems} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TYPOGRAPHY-LED POSITIONING STATEMENT (#b0deb6 Muted Sage) */}
      <section className="border-b border-ink/15 bg-sage py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              The Intelligence Standard
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.14] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Replacing fragmented compliance spreadsheets with verified textile intelligence.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-ink/20 border-t border-ink/20 pt-8 sm:mt-12 md:grid-cols-3 md:divide-x md:divide-y-0 md:pt-10">
            {POSITIONING_PILLARS.map((item, idx) => (
              <div
                key={item.code}
                className={`py-6 first:pt-0 last:pb-0 md:py-0 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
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
      <section className="border-b border-rule bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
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

          {/* Responsive Bento Grid: 1-col mobile, balanced 2-col tablet, 12-col desktop */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-12">
            {/* Large Featured Tile */}
            <Link
              href="/solutions#compliance-saas"
              className="group flex h-full flex-col justify-between border border-rule bg-ivory p-6 transition-colors hover:border-forest sm:p-8 md:col-span-2 lg:col-span-5 lg:row-span-2"
            >
              <div>
                <span className="inline-block border border-forest/30 bg-sagemist px-3 py-1 text-[10px] font-semibold tracking-micro uppercase text-forest">
                  Core SaaS · Live
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold leading-tight text-ink group-hover:text-forest sm:text-3xl">
                  Compliance SaaS &amp; Regulatory Readiness
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-charcoal">
                  Unify EU Digital Product Passport (ESPR) schemas, ZDHC MRSL v3.1 chemical logs, and automated readiness scoring in one compliance workspace.
                </p>
                <ul className="mt-5 space-y-2 border-t border-rule pt-5 text-xs font-medium text-charcoal">
                  <li>• Automated SKU &amp; lot gap diagnostics</li>
                  <li>• Machine-readable GS1 Digital Link export</li>
                  <li>• Consolidated GOTS, OEKO-TEX &amp; RSL matrix</li>
                </ul>
              </div>
              <span className="mt-6 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                Explore Compliance SaaS →
              </span>
            </Link>

            {/* Tall Tile */}
            <Link
              href="/solutions#traceability"
              className="group flex h-full flex-col justify-between border border-rule bg-sagemist p-6 transition-colors hover:border-forest sm:p-7 lg:col-span-3 lg:row-span-2"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  Chain of Custody
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-ink group-hover:text-forest">
                  Supply-Chain Traceability
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-charcoal">
                  Lot-level fibre-to-garment mapping linking incoming cotton bales, spinning yields, and wet-processing batches with automated mass-balance reconciliation.
                </p>
              </div>
              <div className="mt-6 border-t border-ink/15 pt-4">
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
              href="/solutions#climate-tech"
              className="group flex h-full flex-col justify-between border border-rule bg-paper p-6 transition-colors hover:border-forest sm:p-7 lg:col-span-4"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                  Next-Phase R&amp;D
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink group-hover:text-forest">
                  Climate-Tech Innovation
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Next-phase handheld material verification paired with primary mill Life Cycle Assessment (LCA) integration.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                View R&amp;D Roadmap →
              </span>
            </Link>

            {/* Standard Tile 2 */}
            <Link
              href="/sustainability-score"
              className="group flex h-full flex-col justify-between border border-rule bg-paper p-6 transition-colors hover:border-forest sm:p-7 lg:col-span-4"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  EU ESPR Self-Assessment
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink group-hover:text-forest">
                  Sustainability Score Calculator
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Compute a 0–100 lot readiness score across carbon intensity, ZLD water recovery, chemical conformance, fibre mix, and tier traceability.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold tracking-micro uppercase text-forest group-hover:underline">
                Open Score Calculator →
              </span>
            </Link>

            {/* Wide Tile */}
            <Link
              href="/solutions#sourcing"
              className="group flex h-full flex-col justify-between gap-4 border border-rule bg-ivory p-6 transition-colors hover:border-forest sm:p-7 lg:col-span-12 lg:flex-row lg:items-center"
            >
              <div className="max-w-3xl">
                <span className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  Enterprise Governance
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink group-hover:text-forest">
                  Global Buyer &amp; Sourcing Alignment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  Standardized ESG disclosures across Tier-1 to Tier-3 facilities—enabling global apparel brands and buying offices to benchmark verified suppliers.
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
      <section className="border-b border-rule bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Operational Workflow
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              How EasiTex turns mill records into export proof
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-rule border-y border-rule py-8 sm:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-10">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className={`py-6 first:pt-0 last:pb-0 md:py-0 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <span className="font-serif text-2xl font-bold text-forest">{stage.step}.</span>
                <h3 className="mt-2 font-serif text-xl font-bold text-ink">{stage.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{stage.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Interactive Manufacturer Diagnostic
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                Score a fabric batch against 2027 EU ESPR criteria
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-charcoal">
                Input real fibre composition, energy share, water consumption, ZDHC/REACH status, and supply-chain tier depth for instant gap analysis.
              </p>
            </div>
            <Link
              href="/sustainability-score"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-forest px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
            >
              Launch Score Calculator →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. GLOBAL INDUSTRY APPLICATIONS (#FFFFFF) */}
      <section className="border-b border-rule bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 max-w-2xl sm:mb-10">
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

      {/* 04 · THE PRODUCT & 05 · PROGRESS (#FAF9F5) */}
      <ProductRoadmapSections bg="ivory" />

      {/* 6. EXTENDED KNOWLEDGE HUB & INTERNATIONAL CREDIBILITY (#b0deb6 & #FAF9F5) */}
      <section className="border-b border-ink/15 bg-sage py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <MagazineKnowledgeHub articles={articles} />
        </div>
      </section>

      <section className="border-b border-rule bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Standards &amp; Trust Alignment
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Built around global textile compliance frameworks
              </h2>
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

      {/* 7. FULL-WIDTH CLOSING CTA (#FFFFFF) */}
      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Ready for 2027 EU &amp; Global Mandates
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Turn textile sustainability compliance into an export advantage.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal">
              Watch how EasiTex pairs handheld optical fibre verification with lot-level EU compliance scoring.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <WatchDemoButton label="Watch Product Demo" variant="primary" className="w-full sm:w-auto" />
              <Link
                href="/sustainability-score"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-ink bg-paper px-7 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist sm:w-auto"
              >
                Sustainability Score Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
