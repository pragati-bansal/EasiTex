import Link from 'next/link';
import WatchDemoButton from '@/components/WatchDemoButton';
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

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/sustainability-score"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-forest px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink sm:w-auto"
              >
                Sustainability Score Calculator →
              </Link>
              <WatchDemoButton label="Watch Product Demo" variant="outline" className="w-full sm:w-auto" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <figure>
                <div className="aspect-square w-full overflow-hidden rounded-sm border border-rule bg-newsprint">
                  <WireImage
                    src="/images/easitex-scanner-app.png"
                    fallbackSrc="/images/easitex-scanner-app.png"
                    alt="EasiTex handheld optical scanner and mobile EU compliance app analyzing a cotton textile swatch"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-[11px] font-semibold tracking-micro uppercase text-muted">
                  HANDHELD SCANNER &amp; EU COMPLIANCE APP
                </figcaption>
              </figure>
              <figure className="sm:mt-6">
                <div className="aspect-square w-full overflow-hidden rounded-sm border border-rule bg-newsprint">
                  <WireImage
                    src="/images/easitex-scanner-kit.png"
                    fallbackSrc="/images/easitex-scanner-kit.png"
                    alt="EasiTex optical fibre scanner kit verifying organic cotton swatches and woven garment care labels"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-[11px] font-semibold tracking-micro uppercase text-muted">
                  OPTICAL FIBRE &amp; LABEL VERIFICATION
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
