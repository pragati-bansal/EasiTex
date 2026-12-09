'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import FrontPageArticleActions from '@/components/FrontPageArticleActions';
import { formatDate, formatTimeAgo } from '@/lib/format';
import { safeHttpUrl } from '@/lib/safe-url';
import { SITE } from '@/lib/site';
import type { Article, ExternalNewsItem } from '@/lib/types';

type FeedTab = 'all' | 'original' | 'wire';

const INBOUND_SOURCES = [
  { name: 'Google News — Global Textile Compliance & DPP', type: 'Regulatory Search Stream' },
  { name: 'Google News — Sustainable Textiles & Circularity', type: 'Materials & GOTS Search Stream' },
  { name: 'Google News — India Textile & Apparel Exports', type: 'Cluster & Mill Trade Stream' },
  { name: 'The Indian Textile Journal', type: 'Trade Publication RSS' },
  { name: 'Textile South Asia', type: 'Regional Industry RSS' },
  { name: 'Apparel Views', type: 'Apparel Manufacturing RSS' },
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
    .replace(/&nbsp;/g, ' ');
}

function formatOriginalDesk(attribution: string | null): string {
  if (!attribution) return 'EASITEX ORIGINAL · COMPLIANCE DESK';
  const stripped = attribution.replace(/^EasiTex\s+/i, '').trim().toUpperCase();
  return stripped ? `EASITEX ORIGINAL · ${stripped}` : 'EASITEX ORIGINAL · COMPLIANCE DESK';
}

export default function DualNewsStream({
  articles,
  wireItems,
  inboundSources = INBOUND_SOURCES,
}: {
  articles: Article[];
  wireItems: ExternalNewsItem[];
  inboundSources?: { name: string; type: string }[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<FeedTab>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [origin, setOrigin] = useState(SITE.url);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const outboundUrl = `${origin}/rss.xml`;

  useEffect(() => {
    if (!modalOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setModalOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const mixedEntries = useMemo(() => {
    const orig = articles.slice(0, 5).map((article) => ({ kind: 'original' as const, article }));
    const ext = wireItems.slice(0, 6).map((wire) => ({ kind: 'wire' as const, wire }));

    if (tab === 'original') return orig;
    if (tab === 'wire') return ext;

    if (orig.length === 0) return ext.slice(0, 5);
    if (ext.length === 0) return orig.slice(0, 5);

    // Interleave EasiTex Original briefs and External Wire dispatches so the contrast is visible immediately
    const combined: ({ kind: 'original'; article: Article } | { kind: 'wire'; wire: ExternalNewsItem })[] =
      [];
    const maxPairs = Math.max(Math.min(3, orig.length), Math.min(3, ext.length));
    for (let i = 0; i < maxPairs; i++) {
      if (orig[i]) combined.push(orig[i]);
      if (ext[i]) combined.push(ext[i]);
    }
    return combined;
  }, [articles, wireItems, tab]);

  async function copyOutboundUrl() {
    try {
      await navigator.clipboard.writeText(outboundUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      window.prompt('Copy Outbound RSS URL:', outboundUrl);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Dual-Feed Top Meta Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold tracking-micro uppercase">
          <span className="inline-flex items-center gap-2 text-[#14532D]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#14532D]" aria-hidden="true" />
            LIVE TEXTILE INTELLIGENCE
          </span>

          <span className="h-3 w-px bg-[#18181B]/15" aria-hidden="true" />

          <button
            type="button"
            onClick={() =>
              startTransition(async () => {
                await fetch('/api/wire/refresh', { method: 'POST' }).catch(() => null);
                router.refresh();
              })
            }
            disabled={isPending}
            className="inline-flex min-h-[30px] items-center gap-1.5 border-b border-[#18181B]/30 py-0.5 font-semibold text-[#18181B] transition-colors hover:border-[#14532D] hover:text-[#14532D] disabled:opacity-60"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={isPending ? 'animate-spin' : ''}
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
            {isPending ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex min-h-[32px] items-center gap-1.5 border-b border-[#14532D] py-0.5 text-[11px] font-bold tracking-micro uppercase text-[#14532D] transition-colors hover:text-[#18181B]"
        >
          Subscribe / Outbound RSS ↗
        </button>
      </div>

      {/* Interactive Source Filter Pills */}
      <div
        className="mt-4 flex flex-wrap items-center gap-2 border-b border-rule pb-4"
        role="tablist"
        aria-label="Filter dispatches by source"
      >
        {(
          [
            { id: 'all', label: 'All Dispatches' },
            { id: 'original', label: 'EasiTex Original' },
            { id: 'wire', label: 'Industry Wire' },
          ] as const
        ).map((pill) => {
          const active = tab === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(pill.id)}
              className={`min-h-[34px] rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-micro uppercase transition-colors ${
                active
                  ? 'border border-[#14532D] bg-[#b0deb6]/65 font-bold text-[#14532D]'
                  : 'border border-rule bg-paper text-charcoal hover:border-[#14532D] hover:text-[#14532D]'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Dispatches List */}
      <div className="flex flex-1 flex-col">
        {mixedEntries.length === 0 && (
          <div className="border-b border-[#E2DFD7] py-8 text-sm leading-relaxed text-muted">
            {tab === 'original'
              ? 'No EasiTex Original posts have been published yet. Switch to Industry Wire for live external textile dispatches.'
              : 'No live industry wire dispatches loaded right now. Click Refresh to query configured textile RSS feeds.'}
          </div>
        )}
        {mixedEntries.map((entry) => {
          if (entry.kind === 'original') {
            const a = entry.article;
            const cleanTitle = decodeClientEntities(a.title);
            const href = `/knowledge-hub/${encodeURIComponent(a.slug)}`;
            return (
              <article
                key={`orig-${a.id}`}
                className="space-y-2.5 border-b border-[#E2DFD7] border-l-2 border-l-[#2D5A3C] py-5 pl-4 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center gap-2 text-[10px] tracking-micro uppercase">
                  <span className="inline-flex items-center bg-[#b0deb6]/60 px-2.5 py-0.5 font-bold text-[#14532D]">
                    {formatOriginalDesk(a.source_attribution)}
                  </span>
                  <span className="font-semibold text-muted">
                    {a.category}
                    {' • '}
                    <time dateTime={a.published_at ?? undefined}>
                      {formatDate(a.published_at)}
                    </time>
                  </span>
                </div>

                <h2 className="font-serif text-lg font-bold leading-snug tracking-editorial text-[#18181B] sm:text-xl">
                  <Link href={href} className="transition-colors hover:text-[#14532D]">
                    {cleanTitle}
                  </Link>
                </h2>

                <div className="pt-0.5">
                  <FrontPageArticleActions
                    slug={a.slug}
                    internalHref={href}
                    title={cleanTitle}
                    readLabel="READ BRIEF →"
                  />
                </div>
              </article>
            );
          }

          const item = entry.wire;
          const href = safeHttpUrl(item.source_url);
          if (!href) return null;
          const cleanTitle = decodeClientEntities(item.title);
          const cleanSource = decodeClientEntities(item.source_name);

          return (
            <article
              key={`wire-${item.id}`}
              className="space-y-2.5 border-b border-[#E2DFD7] py-5 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-center gap-2 text-[10px] tracking-micro uppercase">
                <span className="inline-flex items-center border border-[#D6D3C9] bg-paper px-2.5 py-0.5 font-semibold text-muted">
                  EXTERNAL SOURCE · {cleanSource}
                </span>
                <span className="font-semibold text-muted">
                  <span className="text-[#14532D]">{item.category}</span>
                  {' • '}
                  <time dateTime={item.published_at}>{formatTimeAgo(item.published_at)}</time>
                </span>
              </div>

              <h2 className="font-serif text-lg font-bold leading-snug tracking-editorial text-[#18181B] sm:text-xl">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#14532D]"
                >
                  {cleanTitle}
                </a>
              </h2>

              <div className="pt-0.5">
                <FrontPageArticleActions
                  externalUrl={href}
                  title={cleanTitle}
                  readLabel="READ ON SOURCE ↗"
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightweight Dual-Feed Syndicate / Outbound RSS Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dual-rss-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-ink/20 bg-ivory p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-micro uppercase text-[#14532D]">
                  Dual RSS Architecture
                </p>
                <h3
                  id="dual-rss-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-ink"
                >
                  Subscribe &amp; Outbound Syndication
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[36px] px-2 text-xs font-semibold tracking-micro uppercase text-muted hover:text-ink"
              >
                Close ✕
              </button>
            </div>

            {/* Outbound Owner Feed */}
            <div className="mt-6 border-l-2 border-[#2D5A3C] bg-paper p-5">
              <p className="text-[10px] font-bold tracking-micro uppercase text-[#14532D]">
                02 · Owner-Updated Feed · EasiTex Original (/rss.xml)
              </p>
              <p className="mt-2 font-mono text-xs font-semibold text-ink break-all sm:text-sm">
                {outboundUrl}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-charcoal">
                Original compliance briefs and sustainability dispatches updated directly by the EasiTex owner.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyOutboundUrl}
                  className="inline-flex min-h-[38px] items-center rounded-full bg-forest px-5 py-1.5 text-xs font-bold tracking-micro uppercase text-white transition-colors hover:bg-ink"
                >
                  {copiedUrl ? 'Copied RSS URL!' : 'Copy RSS URL'}
                </button>
                <a
                  href="/rss.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold tracking-micro uppercase text-[#14532D] hover:underline"
                >
                  Open /rss.xml ↗
                </a>
                <Link
                  href="/rss-feeds"
                  onClick={() => setModalOpen(false)}
                  className="text-xs font-semibold tracking-micro uppercase text-ink hover:text-[#14532D] hover:underline"
                >
                  Integration Docs →
                </Link>
              </div>
            </div>

            {/* Inbound Feeds */}
            <div className="mt-6 border-t border-rule pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-bold tracking-micro uppercase text-muted">
                  Inbound Feeds · Verified Sources Aggregated by EasiTex
                </p>
                <a
                  href="/rss-wire.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold tracking-micro uppercase text-[#14532D] hover:underline"
                >
                  Inbound Wire XML ↗
                </a>
              </div>
              <ul className="mt-3 divide-y divide-rule border-y border-rule">
                {inboundSources.map((src) => (
                  <li key={src.name} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                    <span className="font-semibold text-ink">{src.name}</span>
                    <span className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                      {src.type}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
