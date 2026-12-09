import type { Metadata } from 'next';
import Link from 'next/link';
import IndustryApplications from '@/components/IndustryApplications';
import ProductRoadmapSections from '@/components/ProductRoadmapSections';

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'EasiTex enterprise solutions for lot-level supply-chain traceability, global buyer alignment, and textile value-chain workflows.',
};

export default function SolutionsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Enterprise Solutions
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              An integrated intelligence architecture for sustainable textile trade
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
              From raw cotton ginning and wet-processing dyehouses to European retail procurement, EasiTex connects lot traceability and buyer ESG disclosures into one verifiable system.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="/compliance-saas"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
              >
                Explore Compliance SaaS →
              </Link>
              <Link
                href="/climate-tech"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink bg-paper px-6 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
              >
                Climate-Tech Verification →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Traceability Section (#traceability) */}
      <section id="traceability" className="border-b border-rule bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                01 · Chain of Custody
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
                Supply-Chain Traceability from Bale to Garment Lot
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-charcoal">
                Paper transaction certificates break down between ginning, spinning, and Tier-2 wet processing. EasiTex creates persistent lot graphs linking incoming bale provenance, spinning yield tolerances, dye-batch logs, and export invoices.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="h-full border border-rule bg-ivory p-5">
                  <p className="text-xs font-semibold tracking-micro uppercase text-forest">
                    Mass-Balance Engine
                  </p>
                  <p className="mt-2 text-sm text-charcoal">
                    Checks certified-yarn output ratios against blow-room and comber-noil waste bands systematically.
                  </p>
                </div>
                <div className="h-full border border-rule bg-ivory p-5">
                  <p className="text-xs font-semibold tracking-micro uppercase text-forest">
                    Optical Fibre Verification
                  </p>
                  <p className="mt-2 text-sm text-charcoal">
                    Pairs digital ERP custody with handheld NIR / optical fibre screening records.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-rule bg-sagemist p-6 sm:p-9">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Lot Custody Checkpoints
              </p>
              <ol className="mt-5 divide-y divide-ink/15 border-y border-ink/15">
                <li className="py-4">
                  <p className="text-xs font-semibold tracking-micro uppercase text-muted">
                    Stage 01 · Ginning &amp; Raw Fibre
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-ink">
                    Bale origin, GOTS / GRS scope certificate, and NIR screening
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-xs font-semibold tracking-micro uppercase text-muted">
                    Stage 02 · Spinning &amp; Weaving
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-ink">
                    Cone-lot yield reconciliation and captive renewable power share
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-xs font-semibold tracking-micro uppercase text-muted">
                    Stage 03 · Dyeing &amp; Finishing
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-ink">
                    ZDHC MRSL v3.1 chemical conformance and ZLD water-recovery telemetry
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-xs font-semibold tracking-micro uppercase text-muted">
                    Stage 04 · EU Export Clearance
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-ink">
                    Structured Digital Product Passport &amp; 0–100 sustainability scorecard
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer & Sourcing Alignment (#sourcing) */}
      <section id="sourcing" className="border-b border-rule bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              02 · Global Buyer &amp; Sourcing Alignment
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Comparable compliance disclosures for European &amp; UK buyers
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-ink/85">
              EasiTex standardizes mill-level disclosures across Tier-1 to Tier-4 suppliers so sourcing offices can review primary energy, water recovery, chemical safety, and EU ESPR readiness in one format.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex h-full flex-col border border-ink/15 bg-paper p-7">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Consistent Scoring
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                Multi-Cluster Comparison
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Evaluate facilities using transparent weighted Carbon, Water, Chemical, Fibre, and Traceability criteria.
              </p>
            </div>
            <div className="flex h-full flex-col border border-ink/15 bg-paper p-7">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Audit Consolidation
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                Single Canonical RSL Matrix
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Reduce duplicate laboratory testing across overlapping REACH, OEKO-TEX, and private brand RSL thresholds.
              </p>
            </div>
            <div className="flex h-full flex-col border border-ink/15 bg-paper p-7">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                CSDDD &amp; Scope 3 Proof
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                Primary Facility LCA Data
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Replace generic secondary database averages with metered mill thermal and electrical emission intensities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              03 · Global Value Chain Coverage
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Designed for every participant in sustainable textiles
            </h2>
          </div>
          <IndustryApplications />
        </div>
      </section>

      <div id="climate-tech">
        <ProductRoadmapSections bg="ivory" />
      </div>
    </div>
  );
}
