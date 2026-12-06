import type { Metadata } from 'next';
import Link from 'next/link';
import ComplianceDashboardPreview from '@/components/ComplianceDashboardPreview';
import InquiryForm from '@/components/InquiryForm';
import ProductRoadmapSections from '@/components/ProductRoadmapSections';

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'EasiTex enterprise solutions for EU Digital Product Passports, lot-level supply-chain traceability, global buyer alignment, and climate-tech verification.',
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
              From raw cotton ginning and wet-processing dyehouses to European retail procurement, EasiTex connects regulatory compliance, lot traceability, and material verification into one verifiable system.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="/compliance-saas"
                className="inline-flex min-h-[44px] items-center justify-center bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
              >
                Explore Compliance SaaS
              </Link>
              <a
                href="#demo"
                className="inline-flex min-h-[44px] items-center justify-center border border-ink bg-paper px-6 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
              >
                Request Enterprise Demo
              </a>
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
                    Flags impossible certified-yarn output ratios against blow-room and comber-noil waste bands automatically.
                  </p>
                </div>
                <div className="h-full border border-rule bg-ivory p-5">
                  <p className="text-xs font-semibold tracking-micro uppercase text-forest">
                    Forensic Spot-Checks
                  </p>
                  <p className="mt-2 text-sm text-charcoal">
                    Pairs digital ERP custody with stable isotope and portable NIR fibre verification records.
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
                    Stage 03 · Wet Processing &amp; Garmenting
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-ink">
                    ZDHC InCheck chemical logs, ZLD metering, and GS1 DPP export
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Global Buyer & Sourcing Alignment (#sourcing) */}
      <section id="sourcing" className="border-b border-rule bg-sage py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              02 · Enterprise Governance
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Global Buyer &amp; Sourcing Alignment Across Tier-1 to Tier-3
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink/90">
              European and UK retailers are consolidating vendor rosters around suppliers that can deliver auditable Scope 3, chemical conformance, and ESPR readiness. EasiTex standardizes supplier disclosures so sourcing teams evaluate every mill on comparable primary evidence.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex h-full flex-col border border-ink/15 bg-paper p-7">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Vendor Readiness Index
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                Comparable Mill Scorecards
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Compare renewable energy share, ZLD recovery rates, and DPP field completeness across nominated mills before contract allocation.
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
                Eliminate duplicate laboratory testing across overlapping REACH, OEKO-TEX, and private brand RSL thresholds.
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
                Replace generic global database averages with metered mill thermal and electrical emission intensities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Console Preview */}
      <section className="border-b border-rule bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Platform Preview
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold tracking-editorial text-ink">
                Inspect live lot-level readiness
              </h2>
            </div>
            <Link
              href="/climate-tech"
              className="text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
            >
              View Climate-Tech Roadmap →
            </Link>
          </div>
          <ComplianceDashboardPreview />
        </div>
      </section>

      <ProductRoadmapSections bg="paper" />

      {/* Demo CTA */}
      <section id="demo" className="bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Deploy EasiTex
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
              Schedule a tailored architecture review
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal">
              Share your mill clusters, product lines, and export destinations. Our team will demonstrate lot-level traceability, EU ESPR mapping, and supplier onboarding.
            </p>
          </div>
          <div className="border border-rule bg-paper p-5 sm:p-8">
            <InquiryForm kind="demo" />
          </div>
        </div>
      </section>
    </div>
  );
}
