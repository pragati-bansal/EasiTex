'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Segment {
  id: string;
  label: string;
  headline: string;
  challenge: string;
  workflow: string;
  outcome: string;
  frameworks: string[];
}

const SEGMENTS: Segment[] = [
  {
    id: 'manufacturers',
    label: 'Textile Manufacturers',
    headline: 'Spinning, weaving, and wet-processing mills turning floor telemetry into buyer-ready proof.',
    challenge:
      'Captive solar/wind shares, boiler steam logs, and ZDHC chemical inventories remain trapped in siloed spreadsheets.',
    workflow:
      'EasiTex normalizes facility energy, ZLD water loops, and dosing-point formulations into verified primary intensity baselines.',
    outcome:
      'Streamline buyer audit preparation cycles while qualifying for preferred-vendor European & UK tenders.',
    frameworks: ['ZDHC MRSL v3.1', 'STeP by OEKO-TEX', 'ISO 14040 LCA'],
  },
  {
    id: 'exporters',
    label: 'Apparel Exporters',
    headline: 'Tier-1 cut-and-sew exporters linking multi-tier supplier declarations into EU Digital Product Passports.',
    challenge:
      'Fragmented Tier-2 dyehouse and job-worker documentation stalls EU ESPR compliance and buyer RSL sign-offs.',
    workflow:
      'Assign persistent lot identifiers from yarn procurement to garment packing, generating machine-readable GS1 DPP payloads.',
    outcome:
      'Eliminate duplicate lab testing and clear Hamburg, Rotterdam, and US customs scrutiny without shipment delays.',
    frameworks: ['EU ESPR / DPP', 'REACH Annex XVII', 'GOTS 7.0'],
  },
  {
    id: 'brands',
    label: 'International Brands',
    headline: 'European, UK, and North American apparel brands governing Scope 3 and CSDDD supply-chain risk.',
    challenge:
      'Paper transaction certificates and generic secondary LCA averages cannot withstand green-claims enforcement.',
    workflow:
      'Aggregate primary mill carbon data, forensic origin checks, and verified chemical conformance across nominated vendors.',
    outcome:
      'Achieve auditable, SKU-level ESG transparency across Tier-1 through Tier-3 manufacturing partners.',
    frameworks: ['EU CSDDD', 'PEFCR Apparel', 'Scope 3 SBTi'],
  },
  {
    id: 'suppliers',
    label: 'Material Suppliers',
    headline: 'Fibre producers, chemical formulators, and recycled yarn innovators proving low-impact claims.',
    challenge:
      'Buyers demand verified recycled content, non-PFAS finishes, and regional origin proof before nominating new materials.',
    workflow:
      'Bind batch-level test reports, NIR spectral signatures, and conformance declarations directly to material spec sheets.',
    outcome:
      'Accelerate brand nomination cycles with standardized, tamper-evident material intelligence dossiers.',
    frameworks: ['GRS 4.0', 'OEKO-TEX Standard 100', 'NIR Verification'],
  },
  {
    id: 'sourcing',
    label: 'Global Sourcing Companies',
    headline: 'Buying offices and sourcing houses benchmarking vendor readiness across Indian and Asian clusters.',
    challenge:
      'Evaluating dozens of mills across disparate certification calendars creates blind spots during seasonal capacity allocation.',
    workflow:
      'Compare vendor readiness scores, renewable power coverage, and chemical conformance side-by-side in one console.',
    outcome:
      'Consolidate order books into verified, low-risk mills prepared for 2027–2028 regulatory enforcement.',
    frameworks: ['Vendor Scorecards', 'Mass-Balance Graph', 'CSDDD Due Diligence'],
  },
];

export default function IndustryApplications() {
  const [activeId, setActiveId] = useState(SEGMENTS[0].id);
  const current = SEGMENTS.find((s) => s.id === activeId) ?? SEGMENTS[0];

  return (
    <div>
      {/* Horizontal Segment Selector Tabs (Scrollable on Mobile/Tablet) */}
      <div
        className="no-scrollbar flex overflow-x-auto border-b border-rule"
        role="tablist"
        aria-label="Global industry applications"
      >
        {SEGMENTS.map((seg) => {
          const active = seg.id === current.id;
          return (
            <button
              key={seg.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(seg.id)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-left text-xs font-semibold tracking-micro uppercase transition-colors sm:px-5 ${
                active
                  ? 'border-forest bg-sagemist text-forest'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {seg.label}
            </button>
          );
        })}
      </div>

      {/* Architectural Detail Matrix */}
      <div className="border-x border-b border-rule bg-ivory p-6 sm:p-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-6">
          <h3 className="max-w-3xl font-serif text-2xl font-bold leading-snug tracking-editorial text-ink sm:text-3xl">
            {current.headline}
          </h3>
          <Link
            href="/compliance-saas"
            className="text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
          >
            Explore Compliance SaaS →
          </Link>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-rule">
          <div className="md:pr-8">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-muted">
              Operational Bottleneck
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{current.challenge}</p>
          </div>
          <div className="md:px-8">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Intelligence Layer
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{current.workflow}</p>
          </div>
          <div className="md:pl-8">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">
              Verified Export Outcome
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{current.outcome}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {current.frameworks.map((fw) => (
                <span
                  key={fw}
                  className="border border-rule bg-paper px-2.5 py-1 text-[11px] font-semibold text-ink"
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
