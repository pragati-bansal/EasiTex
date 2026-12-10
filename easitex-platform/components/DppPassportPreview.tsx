const PASSPORT_FIELDS = [
  { label: 'Fibre Composition', value: '100% Organic Cotton', highlight: false },
  { label: 'Ginning & Spinning', value: 'Coimbatore, IN · Tier 2', highlight: false },
  { label: 'Chemical Inventory', value: 'ZDHC MRSL v3.1 Verified', highlight: true },
  { label: 'Carbon Intensity', value: '4.2 kg CO₂e / kg fabric', highlight: false },
] as const;

const CHAIN_STAGES = [
  {
    step: 'Stage 01 · Raw Fibre & Ginning',
    detail: 'Bale-level origin & GOTS transaction certificate',
    final: false,
  },
  {
    step: 'Stage 02 · Wet Processing & Dyehouse',
    detail: 'ZDHC chemical logs, ETP & ZLD energy metering',
    final: false,
  },
  {
    step: 'Stage 03 · Garmenting & Export',
    detail: 'Care label, durability metrics & HS code manifest',
    final: false,
  },
  {
    step: 'EU Port Clearance · 2027–2028',
    detail: 'Machine-readable Digital Product Passport',
    final: true,
  },
] as const;

export default function DppPassportPreview() {
  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-rule bg-[#F4F1EA] p-2.5 sm:p-3.5">
      <div className="rounded-xl border border-ink/80 bg-ivory p-3.5 sm:p-4">
        {/* Schema Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
          <span className="font-serif text-[11px] font-semibold tracking-[0.06em] uppercase text-forest sm:text-xs">
            EU ESPR · Digital Product Passport Schema
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-forest/25 bg-sagemist px-2.5 py-0.5 text-[9px] font-bold tracking-micro uppercase text-forest">
              Illustrative Sample Schema
            </span>
            <span className="font-mono text-[10px] text-muted">FIG. 01 / 2027</span>
          </div>
        </div>

        {/* Body: Lot Passport + Supply-Chain Checkpoints */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-12 lg:grid-cols-1 xl:grid-cols-12 xl:items-stretch">
          {/* Left: Textile Lot Passport Card */}
          <div className="flex flex-col justify-between border border-ink bg-paper md:col-span-6 lg:col-span-1 xl:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 bg-ink px-3 py-2 text-ivory">
                <span className="font-serif text-[11px] font-semibold tracking-wide uppercase">
                  Textile Lot Passport
                </span>
                <span className="font-mono text-[10px] text-ivory/80">
                  LOT #IN-TIR-8841
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 border-b border-rule bg-[#FAF9F6] px-3 py-1">
                <span className="text-[9px] font-semibold tracking-micro uppercase text-muted">
                  Illustrative Sample Schema
                </span>
                <span className="font-mono text-[9px] uppercase text-muted">
                  Format Preview
                </span>
              </div>

              <dl className="divide-y divide-rule px-3">
                {PASSPORT_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 py-2"
                  >
                    <dt className="text-[9px] font-semibold tracking-[0.07em] uppercase text-muted">
                      {field.label}
                    </dt>
                    <dd
                      className={`font-serif text-xs leading-snug ${
                        field.highlight ? 'font-semibold text-forest' : 'text-ink'
                      }`}
                    >
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex items-center gap-2.5 border-t border-rule bg-[#FAF9F6]/70 px-3 py-2.5">
              <svg
                viewBox="0 0 40 40"
                className="h-9 w-9 shrink-0 border border-ink bg-ivory p-1"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="11" height="11" fill="#18181B" />
                <rect x="26" y="3" width="11" height="11" fill="#18181B" />
                <rect x="3" y="26" width="11" height="11" fill="#18181B" />
                <rect x="17" y="17" width="7" height="7" fill="#14532D" />
                <rect x="28" y="26" width="8" height="11" fill="#18181B" />
              </svg>
              <div className="min-w-0">
                <p className="font-serif text-xs font-bold leading-tight text-ink">
                  EU ESPR Traceability Carrier
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-muted">
                  Linked to batch test certificates &amp; customs declarations
                </p>
              </div>
            </div>
          </div>

          {/* Right: 4-Stage Verification Pipeline */}
          <div className="flex flex-col justify-between gap-2 md:col-span-6 lg:col-span-1 xl:col-span-6">
            {CHAIN_STAGES.map((stage) => (
              <div
                key={stage.step}
                className={`border px-3 py-2 ${
                  stage.final
                    ? 'border-forest bg-forest text-white'
                    : 'border-ink/80 bg-paper text-ink'
                }`}
              >
                <p
                  className={`text-[9px] font-semibold tracking-[0.08em] uppercase ${
                    stage.final ? 'text-sage' : 'text-forest'
                  }`}
                >
                  {stage.step}
                </p>
                <p
                  className={`mt-0.5 font-serif text-xs font-medium leading-snug ${
                    stage.final ? 'text-white' : 'text-ink'
                  }`}
                >
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
