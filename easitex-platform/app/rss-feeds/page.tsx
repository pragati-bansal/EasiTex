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
  title: 'Dual RSS Feeds & Syndication',
  description:
    'Consume EasiTex Inbound Live Textile Wire or integrate EasiTex Outbound RSS 2.0 XML syndication (/rss.xml) into external trade portals and websites.',
};

const FETCH_SNIPPET = `const res = await fetch('https://www.easitex.online/rss.xml');
const xml = await res.text();
// Standard RSS 2.0 XML with Access-Control-Allow-Origin: *`;

export default async function RssFeedsPage() {
  const wirePreview = await getExternalNews(4);

  return (
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Dual RSS Intelligence System
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.15] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Inbound Aggregation &amp; Outbound Partner Syndication
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal">
              EasiTex both ingests real-time global textile compliance news and syndicates curated sustainability insights, regulatory briefs, and textile wire dispatches via open RSS 2.0 XML.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-paper py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            {/* 1. Inbound Live Wire */}
            <div className="border-t-2 border-ink pt-6">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                01 · Inbound Live Wire
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Global Textile News Aggregation
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-charcoal">
                Real-time RSS ingestion (`cache: &apos;no-store&apos;`) pulling verified textile, apparel, yarn, dyeing, ZDHC, GOTS, and EU Digital Product Passport updates with strict keyword filtering and full HTML entity decoding.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="/rss-wire.xml"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-ink px-5 py-2 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
                >
                  Open Wire XML (/rss-wire.xml) ↗
                </a>
                <CopyRssButton path="/rss-wire.xml" label="Copy Wire URL" compact />
              </div>

              <div className="mt-8 border-t border-rule pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                    Latest Filtered Inbound Items
                  </p>
                  <Link href="/knowledge-hub#textile-wire" className="text-[11px] font-semibold text-forest hover:underline">
                    Full Wire →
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
            </div>

            {/* 2. Outbound Partner Feed */}
            <div className="border-t-2 border-forest pt-6">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                02 · Outbound Partner Feed
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                External Syndication Endpoint (/rss.xml)
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-charcoal">
                Standard RSS 2.0 XML combining EasiTex’s curated sustainability insights, compliance briefs, and aggregated textile wire items—published with <code className="text-xs font-semibold">Access-Control-Allow-Origin: *</code> so partner portals, industry associations, and RSS readers can pull headlines seamlessly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <CopyRssButton path="/rss.xml" label="Copy Feed URL (/rss.xml)" />
                <a
                  href="/rss.xml"
                  className="inline-flex min-h-[40px] items-center rounded-full bg-forest px-5 py-2 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
                >
                  Open /rss.xml ↗
                </a>
                <a
                  href="/api/rss/outbound"
                  className="inline-flex min-h-[40px] items-center px-2 text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
                >
                  API Mirror (/api/rss/outbound) ↗
                </a>
              </div>

              <div className="mt-8 border-t border-rule pt-5">
                <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">
                  Partner Website Integration Guide
                </p>
                <ol className="mt-3 space-y-2.5 text-sm text-charcoal">
                  <li>
                    <strong className="text-ink">1. RSS Readers &amp; WordPress Widgets:</strong> Paste{' '}
                    <code className="text-xs font-semibold text-forest">https://www.easitex.online/rss.xml</code> into any RSS block, Slack/Teams feed integration, or trade newsletter builder.
                  </li>
                  <li>
                    <strong className="text-ink">2. Direct Browser / Server Fetch:</strong> Consume standard{' '}
                    <code className="text-xs">&lt;channel&gt;</code> / <code className="text-xs">&lt;item&gt;</code> tags (<code className="text-xs">&lt;title&gt;</code>, <code className="text-xs">&lt;link&gt;</code>, <code className="text-xs">&lt;pubDate&gt;</code>, <code className="text-xs">&lt;category&gt;</code>, <code className="text-xs">&lt;description&gt;</code>) directly—CORS enabled globally:
                  </li>
                </ol>
                <pre className="mt-3 overflow-x-auto border border-rule bg-ivory p-4 text-xs leading-relaxed text-ink">
                  <code>{FETCH_SNIPPET}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
