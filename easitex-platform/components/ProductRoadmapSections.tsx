import Link from 'next/link';
import WireImage from '@/components/WireImage';

const PRODUCT_PILLARS = [
  {
    title: 'Fibre Mix Verification',
    detail:
      'Non-destructive optical / NIR screening checks cotton, poly-cotton blends, and recycled vs. virgin synthetic ratios directly at bale or loom stage.',
  },
  {
    title: 'Care-Label & Claim Check',
    detail:
      'Matches physical textile composition against printed care labels, ERP lot tickets, and transaction certificates before shipment.',
  },
  {
    title: 'EU 2027 ESPR Compliance',
    detail:
      'Streams verified fibre & chemical records from mobile and web apps straight into Digital Product Passport payloads.',
  },
];

const MILESTONES = [
  {
    step: '01',
    name: 'Idea',
    status: 'Completed',
    current: false,
    note: 'Compliance & optical traceability architecture scoped.',
  },
  {
    step: '02',
    name: 'Software live',
    status: 'Current',
    current: true,
    note: 'Website, voice helper, Dual RSS & Sustainability Scorer live.',
  },
  {
    step: '03',
    name: 'Scanner build',
    status: 'Next',
    current: false,
    note: 'Handheld optical fibre scanner engineering & calibration.',
  },
  {
    step: '04',
    name: 'Exporter trials',
    status: 'Planned',
    current: false,
    note: 'Field pilots across Indian spinning & apparel clusters.',
  },
  {
    step: '05',
    name: 'Launch',
    status: '2027 Ready',
    current: false,
    note: 'Full hardware + EU DPP SaaS commercial deployment.',
  },
];

const ECOSYSTEM_HIGHLIGHTS = [
  {
    eyebrow: 'Digital Platform',
    title: 'Website & voice helper live',
    detail:
      'Live editorial intelligence hub, Dual RSS syndication, and interactive EU Compliance Scorer deployed for exporters and buyers.',
  },
  {
    eyebrow: 'Intellectual Property',
    title: 'Patent design written',
    detail:
      'Core hardware-to-cloud optical fibre verification architecture and lot reconciliation workflow documented for filing.',
  },
  {
    eyebrow: 'Ecosystem Collaboration',
    title: '3 trade partners: DFU, Sell in Europe, IIT Mandi',
    detail:
      'Anchored by garment trade media, European export market access, and deep-tech R&D mentorship.',
  },
];

export default function ProductRoadmapSections({ bg = 'ivory' }: { bg?: 'ivory' | 'paper' }) {
  const sectionBg = bg === 'paper' ? 'bg-paper' : 'bg-ivory';

  return (
    <section className={`border-b border-rule ${sectionBg} py-12 sm:py-16 lg:py-20`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* 04 · THE PRODUCT */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              04 · THE PRODUCT
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-[1.15] tracking-editorial text-ink sm:text-4xl">
              Handheld optical fibre scanner paired with the compliance app
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-charcoal sm:text-base">
              EasiTex bridges physical factory floor checks with European regulatory readiness—connecting a portable optical fibre scanner to our mobile and web compliance workspace.
            </p>

            <div className="mt-6 divide-y divide-rule border-y border-rule">
              {PRODUCT_PILLARS.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="font-serif text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/sustainability-score"
                className="inline-flex min-h-[42px] items-center rounded-full bg-forest px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
              >
                Try Sustainability Scorer →
              </Link>
              <Link
                href="/climate-tech"
                className="text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
              >
                Read Scanner R&amp;D Brief →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <figure>
                <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-newsprint">
                  <WireImage
                    src="/images/panoramic-inspection.jpg"
                    fallbackSrc="/images/panoramic-looms.jpg"
                    alt="Textile quality inspection and fibre composition verification"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-[11px] font-semibold tracking-micro uppercase text-muted">
                  Physical Fibre &amp; Label Verification
                </figcaption>
              </figure>
              <figure className="sm:mt-6">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-newsprint">
                  <WireImage
                    src="/images/panoramic-mill.jpg"
                    fallbackSrc="/images/panoramic-cotton.jpg"
                    alt="Sustainable solar textile mill connected to EasiTex EU 2027 compliance workflows"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-[11px] font-semibold tracking-micro uppercase text-muted">
                  EU 2027 DPP Cloud Sync
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* 05 · PROGRESS */}
        <div className="mt-14 border-t border-ink/20 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                05 · PROGRESS
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
                Execution roadmap &amp; trade ecosystem
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 border border-forest/35 bg-sage px-3.5 py-1.5 text-[11px] font-bold tracking-micro uppercase text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
              Stage 02 · Software Live
            </span>
          </div>

          {/* 5-Stage Milestone Timeline */}
          <ol className="mt-8 grid grid-cols-1 divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {MILESTONES.map((m) => (
              <li
                key={m.step}
                className={`p-5 ${m.current ? 'bg-sagemist/75' : ''}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-lg font-bold text-forest">{m.step}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold tracking-micro uppercase ${
                      m.current
                        ? 'bg-forest text-white'
                        : 'border border-rule bg-paper text-muted'
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                  {m.name}
                  {m.current && (
                    <span className="ml-1.5 text-xs font-semibold text-forest">[Current]</span>
                  )}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal">{m.note}</p>
              </li>
            ))}
          </ol>

          {/* 3 Ecosystem Proof Highlights */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
            {ECOSYSTEM_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className={`py-5 first:pt-0 last:pb-0 md:py-0 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <p className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
