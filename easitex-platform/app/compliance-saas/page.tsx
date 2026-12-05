import type { Metadata } from 'next';
import Link from 'next/link';
import ComplianceDashboardPreview from '@/components/ComplianceDashboardPreview';
import InquiryForm from '@/components/InquiryForm';

export const metadata: Metadata = {
  title: 'Compliance SaaS',
  description:
    'AI-assisted regulatory compliance, EU Digital Product Passport readiness, and chemical/audit consolidation for textile mills and exporters.',
};

const MODULES = [
  {
    tag: 'EU ESPR · 2027–2028',
    title: 'Digital Product Passport (DPP) Ledger',
    body: 'Structures batch-level fibre composition, country of ginning/spinning/dyeing, care metadata, and GS1 Digital Link payloads directly from mill ERP records.',
  },
  {
    tag: 'Wet Processing',
    title: 'ZDHC MRSL & Chemical Inventory Gate',
    body: 'Maps dyehouse formulations against ZDHC MRSL v3.1, tracks supplier SDS declarations, and flags unverified shop-floor substitutions before audits.',
  },
  {
    tag: 'Audit Consolidation',
    title: 'GOTS, OEKO-TEX & Buyer RSL Crosswalk',
    body: 'Reconciles overlapping buyer RSL limits and transaction certificate workflows into a single evidence calendar, reducing duplicate lab testing.',
  },
  {
    tag: 'Carbon & Energy',
    title: 'Scope 1–3 & Facility LCA Readiness',
    body: 'Normalizes boiler fuel, ZLD electricity, and captive solar/wind wheeling data into primary facility emission intensities for EU & UK procurement tenders.',
  },
];

const WORKFLOW = [
  {
    step: '01',
    title: 'Ingest Existing Mill Records',
    body: 'Connect purchase orders, spinning lot logs, chemical SDS sheets, and lab reports without ripping out existing ERP software.',
  },
  {
    step: '02',
    title: 'Run Automated Gap Diagnostics',
    body: 'Benchmark every SKU and Tier-2 job worker against EU ESPR, buyer RSLs, and GOTS/OEKO-TEX chain-of-custody requirements.',
  },
  {
    step: '03',
    title: 'Export Audit-Ready Evidence',
    body: 'Generate machine-readable passport payloads, consolidated buyer dossiers, and verified sustainability scorecards in minutes.',
  },
];

export default function ComplianceSaasPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Compliance SaaS · Live Platform
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              AI-assisted sustainability compliance built for textile exporters
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
              Move beyond scattered spreadsheets and reactive audit firefighting. EasiTex structures lot-level material, chemical, and carbon evidence so mills and apparel brands meet global regulatory mandates with proof.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <a
                href="#demo"
                className="inline-flex min-h-[44px] items-center justify-center bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
              >
                Book Compliance Demo
              </a>
              <Link
                href="/blueprints"
                className="inline-flex min-h-[44px] items-center justify-center border border-ink bg-paper px-6 py-3 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
              >
                Download Readiness Blueprints
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules */}
      <section className="border-b border-rule bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Platform Modules
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              End-to-end readiness from spinning lot to EU port clearance
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MODULES.map((m) => (
              <div key={m.title} className="flex h-full flex-col border border-rule bg-paper p-6 sm:p-7">
                <span className="self-start border border-forest/25 bg-sagemist px-3 py-1 text-[10px] font-semibold tracking-micro uppercase text-forest">
                  {m.tag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-ink">{m.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Workflow + Console Preview */}
      <section className="border-b border-rule bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            Deployment Workflow
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
            Built to layer over existing mill operations
          </h2>

          <div className="mt-8 grid grid-cols-1 divide-y divide-rule border-y border-rule py-8 sm:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-10">
            {WORKFLOW.map((w, idx) => (
              <div
                key={w.step}
                className={`py-6 first:pt-0 last:pb-0 md:py-0 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <span className="font-serif text-3xl font-bold text-forest">{w.step}.</span>
                <h3 className="mt-3 font-serif text-xl font-bold text-ink">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{w.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <ComplianceDashboardPreview />
          </div>
        </div>
      </section>

      {/* Interactive Demo Form */}
      <section id="demo" className="bg-sage py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border border-ink/15 bg-paper p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Schedule a Walkthrough
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
                See EasiTex Compliance SaaS on your own product lines
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal">
                Tell us whether you operate spinning, wet-processing, garmenting, or brand sourcing. Our team will tailor a 30-minute readiness assessment around your target export markets.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-charcoal">
                <li>• EU ESPR Digital Product Passport schema check</li>
                <li>• ZDHC &amp; buyer RSL gap review</li>
                <li>• Cluster energy &amp; carbon baseline template</li>
              </ul>
            </div>
            <div className="border border-rule bg-ivory p-5 sm:p-7">
              <InquiryForm kind="demo" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
