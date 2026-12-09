import type { Metadata } from 'next';
import Link from 'next/link';
import CopyRssButton from '@/components/CopyRssButton';
import { getExternalNews } from '@/lib/articles';
import { formatTimeAgo } from '@/lib/format';
import { safeHttpUrl } from '@/lib/safe-url';
import { decodeHtmlEntities } from '@/lib/sanitize';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'RSS & Syndication',
  description:
    'Follow EasiTex curated textile trade publications or subscribe to the EasiTex RSS 2.0 feed (/rss.xml).',
};

const CURATED_SOURCES = [
  { name: 'The Indian Textile Journal', kind: 'Trade Publication' },
  { name: 'Textile South Asia', kind: 'Regional Industry Press' },
  { name: 'Apparel Views', kind: 'Apparel Manufacturing Press' },
  { name: 'EU ESPR & Sustainability Briefs', kind: 'Regulatory Coverage' },
];

export default async function RssFeedsPage() {
  const wirePreview = await getExternalNews(4);

  return (
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Syndication
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.15] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              RSS &amp; Industry Sources
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal">
              Subscribe to EasiTex’s original compliance briefs and curated textile trade updates via open RSS 2.0.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-paper py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            {/* 1. Outbound Partner Feed */}
            <div className="border-t-2 border-forest pt-6">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Outbound Partner Feed
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                EasiTex Syndication Feed (/rss.xml)
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-charcoal">
                For partner portals, trade associations, and external websites to pull EasiTex’s original compliance briefs and curated wire in standard RSS 2.0 format.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <CopyRssButton path="/rss.xml" label="Copy RSS Feed" />
                <a
                  href="/rss.xml"
                  className="inline-flex min-h-[40px] items-center text-xs font-semibold tracking-micro uppercase text-ink hover:text-forest hover:underline"
                >
                  Open /rss.xml ↗
                </a>
              </div>
            </div>

            {/* 2. Curated Trade Publications */}
            <div className="border-t-2 border-ink pt-6">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Curated Industry Sources
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Textile Trade Wire
              </h2>
              <ul className="mt-5 divide-y divide-rule border-y border-rule">
                {CURATED_SOURCES.map((src) => (
                  <li key={src.name} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                    <span className="font-semibold text-ink">{src.name}</span>
                    <span className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                      {src.kind}
                    </span>
                  </li>
                ))}
              </ul>

              {wirePreview.length > 0 && (
                <div className="mt-8 border-t border-rule pt-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                      Latest Wire Dispatches
                    </p>
                    <Link href="/knowledge-hub#textile-wire" className="text-[11px] font-semibold text-forest hover:underline">
                      View All →
                    </Link>
                  </div>
                  <ul className="mt-3 divide-y divide-rule">
                    {wirePreview.map((item) => {
                      const href = safeHttpUrl(item.source_url);
                      if (!href) return null;
                      return (
                        <li key={item.id} className="py-3">
                          <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                            <span className="text-forest">{item.category}</span> · {decodeHtmlEntities(item.source_name)} ·{' '}
                            {formatTimeAgo(item.published_at)}
                          </p>
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 block font-serif text-base font-bold leading-snug text-ink hover:text-forest"
                          >
                            {decodeHtmlEntities(item.title)}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
