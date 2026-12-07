import type { Metadata } from 'next';
import Link from 'next/link';
import WatchDemoButton from '@/components/WatchDemoButton';

export const metadata: Metadata = {
  title: 'Climate-Tech Innovation',
  description:
    'EasiTex handheld NIR fibre verification, digital lot traceability, and primary facility LCA integration.',
};

const INITIATIVES = [
  {
    phase: 'Hardware Screening',
    title: 'Handheld NIR Fibre & Blend Verification',
    summary:
      'Portable near-infrared (NIR) spectroscopy calibrated for Indian cotton, poly-cotton, and regenerated cellulosic blends—enabling rapid goods-inward bale and yarn screening before lot commitment.',
    bullets: [
      'Non-destructive optical fibre composition checks',
      'Confidence flagging for dark-dyed or heavily finished fabrics',
      'Direct mobile & web sync to EasiTex lot-level compliance records',
    ],
  },
  {
    phase: 'Forensic & Digital Custody',
    title: 'Lot-Level Traceability & Mass-Balance Graph',
    summary:
      'Pairs physical material spot verification with automated ERP yield reconciliation across ginning, spinning, dyeing, and cutting rooms.',
    bullets: [
      'Flags anomalous input-to-output organic yield ratios',
      'Links bale origin certificates to export customs invoices',
      'Supports customs readiness across EU and US checks',
    ],
  },
  {
    phase: 'Carbon Accounting',
    title: 'Primary Facility LCA Integration',
    summary:
      'Replaces generic secondary database emission factors with metered mill steam, captive renewable electricity, and ZLD water-recovery telemetry.',
    bullets: [
      'Aligned with EU Product Environmental Footprint (PEFCR) rules',
      'Supports cradle-to-gate fabric and yarn intensity disclosures',
      'Tracks thermal and solar-wheeling transition baselines',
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
              Climate-Tech R&amp;D
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Physical verification meets digital textile traceability
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
              Paper certificates alone cannot prove fibre origin or primary carbon intensity. EasiTex integrates handheld material screening, mass-balance lot graphs, and metered Life Cycle Assessment into one verification layer.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <WatchDemoButton label="Watch Product Demo" variant="primary" />
              <Link
                href="/sustainability-score"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink bg-paper px-6 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
              >
                Sustainability Score Calculator →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sagemist py-12 sm:py-16 lg:py-20">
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
    </div>
  );
}
