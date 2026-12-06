'use client';

import { useMemo, useState } from 'react';
import {
  calculateSustainabilityScore,
  DEFAULT_SCORER_INPUT,
  normalizeFibreSplit,
  type SustainabilityInput,
  type SustainabilityResult,
  type TraceabilityTier,
  type TransportMode,
  type ZldStatus,
} from '@/lib/sustainability-score';

interface SavedSummary {
  verificationId: string;
  assessedAt: string;
  savedToDatabase: boolean;
  input: SustainabilityInput;
  result: SustainabilityResult;
}

const PRESETS: { label: string; values: SustainabilityInput }[] = [
  {
    label: 'Export Knit (Tiruppur Mid-Tier)',
    values: DEFAULT_SCORER_INPUT,
  },
  {
    label: 'EU DPP Preferred Solar Mill',
    values: {
      skuName: '220 GSM Organic Cotton Piqué',
      millName: 'Coimbatore Green Looms Pvt Ltd',
      organicPct: 80,
      recycledPct: 20,
      virginPct: 0,
      renewablePct: 88,
      carbonIntensity: 2.9,
      transportMode: 'sea_rail',
      waterLiters: 28,
      zldStatus: 'full_zld',
      certs: {
        zdhcLevel3: true,
        oekotex100: true,
        euReachPfasFree: true,
        gotsBluesign: true,
      },
      traceabilityTier: 4,
      socialAudit: true,
    },
  },
  {
    label: 'High-Risk Virgin Poly Lot',
    values: {
      skuName: '180 GSM Virgin Polyester Interlock',
      millName: 'Unverified Spot Dyehouse',
      organicPct: 0,
      recycledPct: 10,
      virginPct: 90,
      renewablePct: 10,
      carbonIntensity: 15.5,
      transportMode: 'air',
      waterLiters: 145,
      zldStatus: 'standard',
      certs: {
        zdhcLevel3: false,
        oekotex100: true,
        euReachPfasFree: false,
        gotsBluesign: false,
      },
      traceabilityTier: 1,
      socialAudit: false,
    },
  },
];

export default function SustainabilityScorer() {
  const [form, setForm] = useState<SustainabilityInput>(DEFAULT_SCORER_INPUT);
  const [saving, setSaving] = useState(false);
  const [savedSummary, setSavedSummary] = useState<SavedSummary | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const liveResult = useMemo(() => calculateSustainabilityScore(form), [form]);

  function handleFibreChange(key: 'organicPct' | 'recycledPct' | 'virginPct', val: number) {
    setForm((prev) => ({
      ...prev,
      ...normalizeFibreSplit(key, val, prev),
    }));
  }

  async function handleSaveSummary() {
    setSaving(true);
    try {
      const res = await fetch('/api/sustainability-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data?.ok) {
        setSavedSummary({
          verificationId: data.verificationId,
          assessedAt: data.assessedAt,
          savedToDatabase: Boolean(data.savedToDatabase),
          input: data.input,
          result: data.result,
        });
      }
    } catch {
      const fallbackId = `ETX-DPP-LOCAL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      setSavedSummary({
        verificationId: fallbackId,
        assessedAt: new Date().toISOString(),
        savedToDatabase: false,
        input: form,
        result: liveResult,
      });
    } finally {
      setSaving(false);
    }
  }

  async function copyDppJson() {
    if (!savedSummary) return;
    const payload = JSON.stringify(
      {
        schema: 'easitex.dpp.score.v1',
        verificationId: savedSummary.verificationId,
        assessedAt: savedSummary.assessedAt,
        sku: savedSummary.input.skuName,
        mill: savedSummary.input.millName,
        score: savedSummary.result.totalScore,
        verdict: savedSummary.result.verdict,
        pillars: savedSummary.result.pillars,
        fibreMix: {
          organicCertifiedPct: savedSummary.input.organicPct,
          recycledPct: savedSummary.input.recycledPct,
          virginSyntheticPct: savedSummary.input.virginPct,
        },
        certifications: savedSummary.input.certs,
      },
      null,
      2,
    );
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      window.prompt('Copy DPP JSON summary:', payload);
    }
  }

  const gradeBadgeStyle =
    liveResult.grade === 'A'
      ? 'border-[#14532D] bg-[#b0deb6]/65 text-[#14532D]'
      : liveResult.grade === 'B'
        ? 'border-[#14532D]/60 bg-[#EBF3EC] text-[#14532D]'
        : liveResult.grade === 'C'
          ? 'border-[#18181B]/45 bg-[#FAF9F5] text-[#18181B]'
          : 'border-[#991B1B]/50 bg-[#FEF2F2] text-[#991B1B]';

  return (
    <div>
      {/* Quick Benchmark Presets */}
      <div className="mb-8 flex flex-wrap items-center gap-2.5 border-b border-rule pb-5">
        <span className="mr-1 text-[11px] font-semibold tracking-micro uppercase text-muted">
          Load Benchmark:
        </span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setForm(p.values);
              setSavedSummary(null);
            }}
            className="rounded-full border border-rule bg-paper px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-forest hover:bg-sagemist"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Unboxed 2-Column Editorial Calculator */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: 5 Manufacturer Assessment Sections */}
        <div className="space-y-9 lg:col-span-7">
          {/* 1. Batch & Fabric Details */}
          <section className="border-t-2 border-ink pt-5">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              01 · Batch &amp; Fabric Details
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
              SKU Identity &amp; Fibre Composition
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="sku-name" className="block text-xs font-semibold text-ink">
                  Fabric / SKU Name
                </label>
                <input
                  id="sku-name"
                  type="text"
                  value={form.skuName}
                  onChange={(e) => setForm((prev) => ({ ...prev, skuName: e.target.value }))}
                  className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm text-ink focus:border-forest focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="mill-name" className="block text-xs font-semibold text-ink">
                  Mill / Manufacturer Name
                </label>
                <input
                  id="mill-name"
                  type="text"
                  value={form.millName}
                  onChange={(e) => setForm((prev) => ({ ...prev, millName: e.target.value }))}
                  className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm text-ink focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">Fibre Composition (Auto-Normalized)</span>
                <span className="font-semibold text-forest">
                  {form.organicPct + form.recycledPct + form.virginPct}% Total
                </span>
              </div>

              {(
                [
                  {
                    key: 'organicPct',
                    label: 'Organic / Certified Natural Fibre %',
                    val: form.organicPct,
                  },
                  {
                    key: 'recycledPct',
                    label: 'Recycled Fibre (Post-Consumer / Pre-Consumer) %',
                    val: form.recycledPct,
                  },
                  {
                    key: 'virginPct',
                    label: 'Virgin Synthetic / Conventional Fibre %',
                    val: form.virginPct,
                  },
                ] as const
              ).map((item) => (
                <div key={item.key}>
                  <div className="flex justify-between text-xs text-charcoal">
                    <label htmlFor={item.key}>{item.label}</label>
                    <span className="font-bold text-ink">{item.val}%</span>
                  </div>
                  <input
                    id={item.key}
                    type="range"
                    min={0}
                    max={100}
                    value={item.val}
                    onChange={(e) => handleFibreChange(item.key, Number(e.target.value))}
                    className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#14532D]"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 2. Carbon Footprint */}
          <section className="border-t border-rule pt-6">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              02 · Carbon Footprint (25% Weight)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
              Energy Mix, Intensity &amp; Logistics
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex justify-between text-xs text-charcoal">
                  <label htmlFor="renewable-pct">
                    Renewable / Solar Energy Share (Grid / Fossil: {100 - form.renewablePct}%)
                  </label>
                  <span className="font-bold text-forest">{form.renewablePct}% Renewable</span>
                </div>
                <input
                  id="renewable-pct"
                  type="range"
                  min={0}
                  max={100}
                  value={form.renewablePct}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, renewablePct: Number(e.target.value) }))
                  }
                  className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#14532D]"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="carbon-intensity" className="block text-xs font-semibold text-ink">
                    Estimated Carbon Intensity (kg CO₂e / kg fabric)
                  </label>
                  <input
                    id="carbon-intensity"
                    type="number"
                    min={0.5}
                    max={30}
                    step={0.1}
                    value={form.carbonIntensity}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        carbonIntensity: Number(e.target.value) || 0.5,
                      }))
                    }
                    className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm font-medium text-ink focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="transport-mode" className="block text-xs font-semibold text-ink">
                    Primary Export Transport Mode
                  </label>
                  <select
                    id="transport-mode"
                    value={form.transportMode}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        transportMode: e.target.value as TransportMode,
                      }))
                    }
                    className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm text-ink focus:border-forest focus:outline-none"
                  >
                    <option value="sea_rail">Sea / Rail Freight (Low Emission)</option>
                    <option value="regional_road">Regional Road Freight</option>
                    <option value="air">Air Freight (High Carbon Penalty)</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Water Footprint */}
          <section className="border-t border-rule pt-6">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              03 · Water Footprint (25% Weight)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
              Wet-Processing Draw &amp; ZLD Recovery
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="water-liters" className="block text-xs font-semibold text-ink">
                  Water Consumption (Liters / kg fabric)
                </label>
                <input
                  id="water-liters"
                  type="number"
                  min={5}
                  max={250}
                  step={1}
                  value={form.waterLiters}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, waterLiters: Number(e.target.value) || 5 }))
                  }
                  className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm font-medium text-ink focus:border-forest focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="zld-status" className="block text-xs font-semibold text-ink">
                  Wastewater Recycling / ZLD Status
                </label>
                <select
                  id="zld-status"
                  value={form.zldStatus}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, zldStatus: e.target.value as ZldStatus }))
                  }
                  className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm text-ink focus:border-forest focus:outline-none"
                >
                  <option value="full_zld">Full ZLD (Zero Liquid Discharge)</option>
                  <option value="partial_etp">Partial ETP Water Recycling</option>
                  <option value="standard">Standard Effluent Discharge</option>
                </select>
              </div>
            </div>
          </section>

          {/* 4. Chemical & Dye Compliance */}
          <section className="border-t border-rule pt-6">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              04 · Chemical &amp; Dye Compliance (25% Weight)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
              Restricted Substance &amp; Formulation Standards
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  { key: 'zdhcLevel3', label: 'ZDHC MRSL Level 3 Conformance (+7 pts)' },
                  { key: 'euReachPfasFree', label: 'EU REACH / PFAS-Free Verified (+7 pts)' },
                  { key: 'oekotex100', label: 'OEKO-TEX Standard 100 (+6 pts)' },
                  { key: 'gotsBluesign', label: 'GOTS 7.0 / Bluesign Approved (+5 pts)' },
                ] as const
              ).map((c) => {
                const checked = form.certs[c.key];
                return (
                  <label
                    key={c.key}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors ${
                      checked
                        ? 'border-forest bg-sagemist/60 font-semibold text-ink'
                        : 'border-rule bg-paper text-charcoal hover:border-ink/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          certs: { ...prev.certs, [c.key]: e.target.checked },
                        }))
                      }
                      className="h-4 w-4 accent-[#14532D]"
                    />
                    <span>{c.label}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* 5. Supply Chain Traceability */}
          <section className="border-t border-rule pt-6">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              05 · Supply Chain Traceability (10% Weight)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
              Custody Depth &amp; Labour Governance
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="trace-tier" className="block text-xs font-semibold text-ink">
                  Verified Tier Visibility
                </label>
                <select
                  id="trace-tier"
                  value={form.traceabilityTier}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      traceabilityTier: Number(e.target.value) as TraceabilityTier,
                    }))
                  }
                  className="mt-1.5 min-h-[42px] w-full border-b border-ink/35 bg-transparent px-1 py-1.5 text-sm text-ink focus:border-forest focus:outline-none"
                >
                  <option value={1}>Tier 1 — Cut &amp; Sew Only</option>
                  <option value={2}>Tier 2 — Fabric &amp; Wet-Processing</option>
                  <option value={3}>Tier 3 — Spinning &amp; Yarn Lot Linked</option>
                  <option value={4}>Tier 4 — Farm-to-Fibre Origin Traceable</option>
                </select>
              </div>

              <label
                className={`mt-4 flex min-h-[48px] cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors sm:mt-0 ${
                  form.socialAudit
                    ? 'border-forest bg-sagemist/60 font-semibold text-ink'
                    : 'border-rule bg-paper text-charcoal hover:border-ink/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={form.socialAudit}
                  onChange={(e) => setForm((prev) => ({ ...prev, socialAudit: e.target.checked }))}
                  className="h-4 w-4 accent-[#14532D]"
                />
                <span>Social / Labour Audit Verified (SA8000 / BSCI / WRAP)</span>
              </label>
            </div>
          </section>
        </div>

        {/* Right Sticky Summary Panel */}
        <aside className="lg:col-span-5">
          <div className="sticky top-20 border-t-2 border-forest bg-paper p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Real-Time EU DPP Score Engine
            </p>
            <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-rule pb-5">
              <div>
                <p className="font-serif text-5xl font-bold leading-none text-ink sm:text-6xl">
                  {liveResult.totalScore}
                  <span className="text-xl font-normal text-muted"> / 100</span>
                </p>
                <p className="mt-2 text-xs text-muted">
                  {form.skuName || 'Unnamed SKU'} · {form.millName || 'Manufacturer'}
                </p>
              </div>
              <span
                className={`shrink-0 border px-3 py-1.5 text-xs font-bold tracking-micro uppercase ${gradeBadgeStyle}`}
              >
                Grade {liveResult.grade}
              </span>
            </div>

            <div className={`mt-4 border px-4 py-3 text-sm font-semibold ${gradeBadgeStyle}`}>
              {liveResult.verdict}
            </div>

            {/* 5 Weighted Pillar Breakdown */}
            <div className="mt-6 space-y-3.5">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-muted">
                Weighted Pillar Breakdown
              </p>
              {liveResult.pillars.map((p) => {
                const pct = Math.round((p.score / p.max) * 100);
                return (
                  <div key={p.key}>
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-ink">
                        {p.label} ({p.weightPct}%)
                      </span>
                      <span className="font-bold text-forest">
                        {p.score} / {p.max}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-ivory">
                      <div
                        className="h-full bg-forest transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Actionable Recommendations */}
            <div className="mt-7 border-t border-rule pt-5">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Score Improvement Pathways
              </p>
              {liveResult.recommendations.length > 0 ? (
                <ul className="mt-3 divide-y divide-rule">
                  {liveResult.recommendations.map((rec) => (
                    <li key={rec.title} className="py-2.5 text-xs leading-relaxed text-charcoal">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-ink">{rec.title}</strong>
                        <span className="shrink-0 bg-sage px-2 py-0.5 text-[10px] font-bold tracking-micro uppercase text-ink">
                          +{rec.gainPts} pts
                        </span>
                      </div>
                      <p className="mt-1 text-muted">{rec.detail}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-forest">
                  All primary EU ESPR sustainability and chemical benchmarks are currently satisfied.
                </p>
              )}
            </div>

            {/* Save & Generate DPP Verification Summary */}
            <div className="mt-7 border-t border-rule pt-5">
              <button
                type="button"
                onClick={handleSaveSummary}
                disabled={saving}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-forest px-6 py-3 text-xs font-bold tracking-micro uppercase text-white transition-colors hover:bg-ink disabled:opacity-60"
              >
                {saving ? 'Generating Verification…' : 'Save & Generate DPP Verification Summary'}
              </button>

              {savedSummary && (
                <div className="mt-4 border border-forest/35 bg-sagemist/55 p-4 text-xs text-ink">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold tracking-micro uppercase text-forest">
                      DPP Verification Record Ready
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink">
                      {savedSummary.verificationId}
                    </span>
                  </div>
                  <p className="mt-1.5 text-charcoal">
                    Score <strong>{savedSummary.result.totalScore}/100</strong> ({savedSummary.result.verdict})
                    {savedSummary.savedToDatabase
                      ? ' — archived to EasiTex Supabase verification ledger.'
                      : ' — verification payload generated cleanly (preview mode).'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={copyDppJson}
                      className="font-bold tracking-micro uppercase text-forest hover:underline"
                    >
                      {copiedSummary ? 'Copied DPP JSON!' : 'Copy DPP JSON'}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="font-bold tracking-micro uppercase text-ink hover:underline"
                    >
                      Print / Save PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
