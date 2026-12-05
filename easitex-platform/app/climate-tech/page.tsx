import type { Metadata } from 'next';
import Link from 'next/link';
import InquiryForm from '@/components/InquiryForm';

export const metadata: Metadata = {
  title: 'Climate-Tech Innovation',
  description:
    'EasiTex next-phase R&D roadmap: handheld NIR fibre verification, digital lot traceability, and primary facility LCA integration.',
};

const INITIATIVES = [
  {
    phase: 'Phase 2 · Hardware Screening',
    title: 'Handheld NIR Fibre & Blend Verification',
    summary:
      'Portable near-infrared (NIR) spectroscopy calibrated for Indian cotton, poly-cotton, and regenerated cellulosic blends—enabling rapid goods-inward bale and yarn screening before lot commitment.',
    bullets: [
      'Sub-10-second non-destructive fibre composition checks',
      'Confidence flagging for dark-dyed or heavily finished fabrics',
      'Direct mobile sync to EasiTex lot-level compliance records',
    ],
  },
  {
    phase: 'Phase 2 · Forensic & Digital Custody',
    title: 'Lot-Level Traceability & Mass-Balance Graph',
    summary:
      'Pairs physical stable-isotope spot verification with automated ERP yield reconciliation across ginning, spinning, dyeing, and cutting rooms.',
    bullets: [
      'Detects impossible input-to-output organic yield ratios automatically',
      'Links bale origin certificates to export customs invoices',
      'Reduces port detention risk in EU and US customs checks',
    ],
  },
  {
    phase: 'Phase 3 · Carbon Accounting',
    title: 'Automated Primary Facility LCA Engine',
    summary:
      'Replaces generic secondary database emission factors with metered mill steam, captive renewable electricity, and ZLD water-recovery telemetry.',
    bullets: [
      'Aligned with EU Product Environmental Footprint (PEFCR) rules',
      'Supports cradle-to-gate fabric and yarn intensity disclosures',
      'Tracks abatement ROI for boiler and solar-thermal upgrades',
    ],
  },
];

export default function ClimateTechPage() {
  return (
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Climate-Tech R&amp;D · Next-Phase Expansion
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Physical verification meets digital textile traceability
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
              Paper certificates alone cannot prove fibre origin or primary carbon intensity. EasiTex’s next-phase climate-tech roadmap integrates handheld material screening, mass-balance lot graphs, and metered Life Cycle Assessment into one verification layer.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <a
                href="#pilot"
                className="inline-flex min-h-[44px] items-center justify-center bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
              >
                Join Field Pilot Program
              </a>
              <Link
                href="/knowledge-hub?q=Traceability"
                className="inline-flex min-h-[44px] items-center justify-center border border-ink bg-paper px-6 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
              >
                Read Traceability Research →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((item) => (
              <div key={item.title} className="flex h-full flex-col border border-rule bg-paper p-6 sm:p-7">
                <span className="self-start border border-forest/25 bg-sagemist px-3 py-1 text-[10px] font-semibold tracking-micro uppercase text-forest">
                  {item.phase}
                </span>
                <h2 className="mt-4 font-serif text-2xl font-bold text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">{item.summary}</p>
                <ul className="mt-auto space-y-2 border-t border-rule pt-5 text-sm text-charcoal">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-0.5 text-forest">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pilot" className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Cluster Pilot Partnerships
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
              Partner with EasiTex on Tiruppur, Surat, and Coimbatore field trials
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal">
              We are partnering with forward-looking spinning mills, ZLD wet-processing clusters, and global apparel sourcing offices to validate handheld screening and primary LCA workflows.
            </p>
          </div>
          <div className="border border-rule bg-ivory p-5 sm:p-8">
            <InquiryForm
              kind="demo"
              defaultMessage="Interested in participating in the EasiTex Climate-Tech field pilot (NIR screening / traceability / primary LCA)."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
