'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatDate, formatTimeAgo } from '@/lib/format';
import { safeHttpUrl } from '@/lib/safe-url';
import type { Article, ExternalNewsItem } from '@/lib/types';

type FeedTab = 'all' | 'original' | 'wire';

const TABS: { id: FeedTab; label: string }[] = [
  { id: 'all', label: 'All Dispatches' },
  { id: 'original', label: 'EasiTex Original' },
  { id: 'wire', label: 'Industry Wire' },
];

function decodeClientEntities(text: string): string {
  if (!text) return '';
  return text
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#039;/g, "'")
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”')
    .replace(/&ldquo;/g, '“')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&nbsp;/g, ' ');
}

export default function DualNewsStream({
  articles,
  wireItems,
  ownerWireItems = [],
}: {
  articles: Article[];
  wireItems: ExternalNewsItem[];
  ownerWireItems?: ExternalNewsItem[];
}) {
  const [tab, setTab] = useState<FeedTab>('all');

  const entries = useMemo(() => {
    const origArticles = articles.map((article) => ({ kind: 'original' as const, article }));
    const origWire = ownerWireItems.map((wire) => ({ kind: 'owner-wire' as const, wire }));
    const orig = [...origArticles, ...origWire].slice(0, 5);
    const ext = wireItems.slice(0, 6).map((wire) => ({ kind: 'wire' as const, wire }));

    if (tab === 'original') return orig;
    if (tab === 'wire') return ext;

    if (orig.length === 0) return ext.slice(0, 5);
    if (ext.length === 0) return orig.slice(0, 5);

    const combined: (
      | { kind: 'original'; article: Article }
      | { kind: 'owner-wire'; wire: ExternalNewsItem }
      | { kind: 'wire'; wire: ExternalNewsItem }
    )[] = [];
    const maxPairs = Math.max(Math.min(3, orig.length), Math.min(3, ext.length));
    for (let i = 0; i < maxPairs; i++) {
      if (orig[i]) combined.push(orig[i]);
      if (ext[i]) combined.push(ext[i]);
    }
    return combined;
  }, [articles, ownerWireItems, wireItems, tab]);

  return (
    <div className="flex flex-1 flex-col">
      {/* Understated Editorial Section Header */}
      <div className="pb-2">
        <h2 className="text-xs font-semibold tracking-micro uppercase text-ink">
          Latest Dispatches
        </h2>
      </div>

      {/* Clean Editorial Underline Tabs */}
      <div
        role="tablist"
        aria-label="Filter dispatches by source"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule pt-2"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`-mb-px min-h-[38px] border-b-2 pb-2 text-xs tracking-micro uppercase transition-colors ${
                active
                  ? 'border-[#14532D] font-bold text-[#14532D]'
                  : 'border-transparent font-medium text-charcoal/75 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Clean Publication List */}
      <div className="flex flex-1 flex-col divide-y divide-[#E2DFD7]">
        {entries.length === 0 && (
          <p className="py-8 text-sm leading-relaxed text-muted">
            {tab === 'original'
              ? 'No EasiTex Original posts have been published yet. Switch to Industry Wire for live external textile updates.'
              : tab === 'wire'
                ? 'No live industry wire dispatches loaded right now.'
                : 'No dispatches available right now. Published briefs from Knowledge Hub and live textile RSS updates will appear here automatically.'}
          </p>
        )}

        {entries.map((entry) => {
          if (entry.kind === 'original') {
            const a = entry.article;
            const cleanTitle = decodeClientEntities(a.title);
            const cleanSummary = a.summary ? decodeClientEntities(a.summary) : '';
            const href = `/knowledge-hub/${encodeURIComponent(a.slug)}`;

            return (
              <article
                key={`orig-${a.id}`}
                className="border-l-2 border-l-[#2D5A3C] py-4 pl-4 first:pt-4 last:pb-0 sm:py-5"
              >
                <p className="text-[10px] tracking-micro uppercase text-muted">
                  <span className="font-bold text-[#14532D]">EASITEX ORIGINAL</span>
                  {' · '}
                  <time dateTime={a.published_at ?? undefined}>{formatDate(a.published_at)}</time>
                </p>

                <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug tracking-editorial text-[#18181B] sm:text-xl">
                  <Link href={href} className="transition-colors hover:text-[#14532D]">
                    {cleanTitle}
                  </Link>
                </h3>

                {cleanSummary && (
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-charcoal">
                    {cleanSummary}
                  </p>
                )}

                <div className="mt-2">
                  <Link
                    href={href}
                    className="inline-flex items-center text-xs font-semibold tracking-micro uppercase text-[#14532D] hover:underline"
                  >
                    Read ↗
                  </Link>
                </div>
              </article>
            );
          }

          const item = entry.wire;
          const href = safeHttpUrl(item.source_url);
          if (!href) return null;
          const cleanTitle = decodeClientEntities(item.title);
          const cleanSource = decodeClientEntities(item.source_name);
          const isOwnerWire = entry.kind === 'owner-wire';

          return (
            <article
              key={`${entry.kind}-${item.id}`}
              className={
                isOwnerWire
                  ? 'border-l-2 border-l-[#2D5A3C] py-4 pl-4 first:pt-4 last:pb-0 sm:py-5'
                  : 'py-4 first:pt-4 last:pb-0 sm:py-5'
              }
            >
              <p className="text-[10px] tracking-micro uppercase text-muted">
                {isOwnerWire ? (
                  <span className="font-bold text-[#14532D]">EASITEX OWNER FEED · {cleanSource}</span>
                ) : (
                  <span className="font-semibold text-charcoal">{cleanSource}</span>
                )}
                {' · '}
                <time dateTime={item.published_at}>{formatTimeAgo(item.published_at)}</time>
              </p>

              <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug tracking-editorial text-[#18181B] sm:text-xl">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#14532D]"
                >
                  {cleanTitle}
                </a>
              </h3>

              <div className="mt-2">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-semibold tracking-micro uppercase text-[#14532D] hover:underline"
                >
                  Read ↗
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
