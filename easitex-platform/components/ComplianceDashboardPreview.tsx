'use client';

import { useState } from 'react';

interface LotRecord {
  lotId: string;
  cluster: string;
  material: string;
  destination: string;
  readinessScore: number;
  dppFields: string;
  chemicalStatus: string;
  carbonIntensity: string;
  custodyStatus: string;
  checks: { label: string; status: string; ok: boolean }[];
}

const LOTS: LotRecord[] = [
  {
    lotId: 'LOT #IN-TIR-8841',
    cluster: 'Tiruppur, Tamil Nadu',
    material: '100% Combed Organic Cotton Single Jersey (180 GSM)',
    destination: 'EU ESPR · Germany & Nordic Retail',
    readinessScore: 96,
    dppFields: '40 / 42 Attributes Verified',
    chemicalStatus: 'ZDHC MRSL v3.1 Level 3',
    carbonIntensity: '4.18 kg CO₂e / kg',
    custodyStatus: 'GOTS 7.0 TC + Isotopic Match',
    checks: [
      { label: 'Ginning & Spinning Origin Ledger', status: 'Verified (Gujarat → Tiruppur)', ok: true },
      { label: 'Dyehouse InCheck Formulation Log', status: '100% Conformant', ok: true },
      { label: 'ZLD Effluent & Steam Metering', status: 'Primary Telemetry Linked', ok: true },
      { label: 'GS1 Digital Link QR Payload', status: 'Ready for Customs Export', ok: true },
    ],
  },
  {
    lotId: 'LOT #IN-SUR-4012',
    cluster: 'Surat, Gujarat',
    material: '65/35 Recycled Polyester–Cotton Twill (240 GSM)',
    destination: 'UK & EU Workwear Procurement',
    readinessScore: 89,
    dppFields: '37 / 42 Attributes Verified',
    chemicalStatus: 'ZDHC MRSL v3.1 + OEKO-TEX',
    carbonIntensity: '3.64 kg CO₂e / kg',
    custodyStatus: 'GRS 4.0 Chain of Custody',
    checks: [
      { label: 'Recycled PET Chip Transaction Cert', status: 'Verified Batch #GRS-912', ok: true },
      { label: 'PFAS / Total Organic Fluorine Screen', status: 'ND (< 10 ppm)', ok: true },
      { label: 'Biomass Boiler Steam Allocation', status: 'Audited Monthly Baseline', ok: true },
      { label: 'Tier-2 Finishing Sub-Meter Upload', status: 'Pending Final Lab Sign-Off', ok: false },
    ],
  },
  {
    lotId: 'LOT #IN-CBE-2190',
    cluster: 'Coimbatore, Tamil Nadu',
    material: 'Ne 40s Compact Ring-Spun BCI Cotton Yarn',
    destination: 'EU Vertical Brand Nomination',
    readinessScore: 98,
    dppFields: '41 / 42 Attributes Verified',
    chemicalStatus: 'Spinning Dry Process · Clean',
    carbonIntensity: '2.45 kg CO₂e / kg',
    custodyStatus: 'ERP Mass-Balance Locked',
    checks: [
      { label: 'Captive Wind-Solar Wheeling Share', status: '71% Renewable Electricity', ok: true },
      { label: 'Goods-Inward NIR Bale Screening', status: '0% Blend Contamination', ok: true },
      { label: 'Comber-Noil Waste Reconciliation', status: 'Within 0.4% Tolerance', ok: true },
      { label: 'Primary Facility PEFCR Intensity', status: 'ISO 14040 Export Ready', ok: true },
    ],
  },
];

export default function ComplianceDashboardPreview() {
  const [selectedId, setSelectedId] = useState(LOTS[0].lotId);
  const active = LOTS.find((l) => l.lotId === selectedId) ?? LOTS[0];

  return (
    <div className="overflow-hidden border border-rule bg-paper">
      {/* Window Header Bar */}
      <div className="flex flex-col gap-3 border-b border-rule bg-ivory px-4 py-3.5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 shrink-0 bg-forest" aria-hidden="true" />
          <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">
            EasiTex Compliance Intelligence Console · Live Lot Readiness Preview
          </p>
        </div>
        <div
          className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Select sample production lot"
        >
          {LOTS.map((lot) => {
            const isSelected = lot.lotId === active.lotId;
            return (
              <button
                key={lot.lotId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(lot.lotId)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap border px-3 py-1.5 text-[11px] font-semibold tracking-micro uppercase transition-colors lg:min-h-[32px] lg:py-1 ${
                  isSelected
                    ? 'border-forest bg-forest text-white'
                    : 'border-rule bg-paper text-charcoal hover:border-ink'
                }`}
              >
                {lot.lotId}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Dashboard Body */}
      <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* Left: Lot Summary & Readiness Metrics */}
        <div className="min-w-0 border-b border-rule p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                {active.cluster} · {active.destination}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-ink">{active.material}</h3>
            </div>
            <div className="border border-forest bg-sagemist px-4 py-2 text-right">
              <p className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                Readiness Score
              </p>
              <p className="font-serif text-3xl font-bold leading-none text-ink">
                {active.readinessScore}%
              </p>
            </div>
          </div>

          {/* 4 Metric Tiles */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="border border-rule bg-ivory p-4">
              <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                EU ESPR / DPP Schema
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{active.dppFields}</p>
            </div>
            <div className="border border-rule bg-ivory p-4">
              <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                Chemical Conformance
              </p>
              <p className="mt-1.5 text-sm font-semibold text-forest">{active.chemicalStatus}</p>
            </div>
            <div className="border border-rule bg-ivory p-4">
              <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                Primary Carbon Intensity
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{active.carbonIntensity}</p>
            </div>
            <div className="border border-rule bg-ivory p-4">
              <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                Chain of Custody
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{active.custodyStatus}</p>
            </div>
          </div>
        </div>

        {/* Right: Verification Checklist */}
        <div className="min-w-0 p-5 sm:p-8">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-muted">
            Automated Verification Audit Trail
          </p>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {active.checks.map((chk) => (
              <li
                key={chk.label}
                className="flex flex-col items-start justify-between gap-2 py-3.5 sm:flex-row sm:items-center sm:gap-4"
              >
                <span className="text-sm font-medium text-ink">{chk.label}</span>
                <span
                  className={`shrink-0 border px-2.5 py-0.5 text-[11px] font-semibold ${
                    chk.ok
                      ? 'border-forest/30 bg-sagemist text-forest'
                      : 'border-amber-600/30 bg-amber-50 text-amber-900'
                  }`}
                >
                  {chk.status}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Interactive preview illustrating lot-level data unification across ERP, dyehouse logs, and primary mill energy telemetry.
          </p>
        </div>
      </div>
    </div>
  );
}
