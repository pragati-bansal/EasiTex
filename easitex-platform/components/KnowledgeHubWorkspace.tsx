'use client';

import { useState } from 'react';
import ArchiveExplorer from '@/components/ArchiveExplorer';
import ArticleCard from '@/components/ArticleCard';
import CopyRssButton from '@/components/CopyRssButton';
import ExternalNewsWire from '@/components/ExternalNewsWire';
import LiveWireControls from '@/components/LiveWireControls';
import { formatTimeAgo } from '@/lib/format';
import { safeHttpUrl } from '@/lib/safe-url';
import { decodeHtmlEntities } from '@/lib/sanitize';
import type { Article, ExternalNewsItem } from '@/lib/types';

type SelectedFeed = 'wire' | 'owner';

export default function KnowledgeHubWorkspace({
  articles,
  wireItems,
  ownerWireItems = [],
  initialQuery = '',
  initialFeed = 'wire',
}: {
  articles: Article[];
  wireItems: ExternalNewsItem[];
  ownerWireItems?: ExternalNewsItem[];
  initialQuery?: string;
  initialFeed?: SelectedFeed;
}) {
  const [selectedFeed, setSelectedFeed] = useState<SelectedFeed>(initialFeed);

  function selectFeed(feed: SelectedFeed) {
    setSelectedFeed(feed);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('feed', feed);
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history errors
    }
  }

  return (
    <div>
      {/* 1. TOP: Knowledge Hub Header + Full-Width Research & Compliance Briefings */}
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Knowledge Hub
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Textile Sustainability Research &amp; Briefings
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal">
              Search verified dispatches across EU ESPR regulations, wet-processing decarbonization, certification matrices, and fibre traceability technology.
            </p>
          </div>
        </div>
      </section>

      <section id="original-briefs" className="border-b border-ink/15 bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-6 border-b border-ink/15 pb-4">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Original
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold tracking-editorial text-ink sm:text-3xl">
              Research &amp; Compliance Briefings
            </h2>
          </div>
          <ArchiveExplorer articles={articles} initialQuery={initialQuery} />
        </div>
      </section>

      {/* 2. BELOW: Side-by-Side Dual RSS Feed Cards + Inline Selected Feed Viewer */}
      <section id="textile-wire" className="bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Dual RSS Intelligence Feeds
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Choose an RSS Feed to View Below
            </h2>
          </div>

          {/* Two RSS Cards Side-by-Side */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* 01 · External Aggregated Feed (Google News & Trade Platforms) */}
            <div
              className={`flex flex-col justify-between border p-6 transition-colors ${
                selectedFeed === 'wire'
                  ? 'border-2 border-forest bg-paper'
                  : 'border-rule bg-paper/75 hover:border-ink/30'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                    01 · Global Platform Aggregator
                  </p>
                  <span className="border border-rule bg-ivory px-2.5 py-0.5 text-[10px] font-semibold tracking-micro uppercase text-muted">
                    {wireItems.length} Live Dispatches
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
                  Inbound Live Wire
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  Automatically pulls and updates textile, EU DPP, ZDHC, and GOTS headlines from major platforms like Google News and global trade journals.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-rule pt-4">
                <button
                  type="button"
                  aria-pressed={selectedFeed === 'wire'}
                  onClick={() => selectFeed('wire')}
                  className={`inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-xs font-semibold tracking-micro uppercase transition-colors ${
                    selectedFeed === 'wire'
                      ? 'bg-forest text-white'
                      : 'border border-ink bg-ivory text-ink hover:border-forest hover:bg-forest hover:text-white'
                  }`}
                >
                  {selectedFeed === 'wire' ? 'Viewing Live Wire' : 'View Live Wire'}
                </button>
                <CopyRssButton path="/rss-wire.xml" label="Copy URL" compact />
              </div>
            </div>

            {/* 02 · Owner-Updated Feed */}
            <div
              className={`flex flex-col justify-between border p-6 transition-colors ${
                selectedFeed === 'owner'
                  ? 'border-2 border-forest bg-paper'
                  : 'border-rule bg-paper/75 hover:border-ink/30'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                    02 · Owner-Published Feed
                  </p>
                  <span className="border border-rule bg-ivory px-2.5 py-0.5 text-[10px] font-semibold tracking-micro uppercase text-muted">
                    {articles.length + ownerWireItems.length} Owner Dispatches
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
                  EasiTex Owner RSS
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  Direct briefings, policy commentary, and sustainability updates written and updated by the EasiTex owner.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-rule pt-4">
                <button
                  type="button"
                  aria-pressed={selectedFeed === 'owner'}
                  onClick={() => selectFeed('owner')}
                  className={`inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-xs font-semibold tracking-micro uppercase transition-colors ${
                    selectedFeed === 'owner'
                      ? 'bg-forest text-white'
                      : 'border border-ink bg-ivory text-ink hover:border-forest hover:bg-forest hover:text-white'
                  }`}
                >
                  {selectedFeed === 'owner' ? 'Viewing Owner Feed' : 'View Owner Feed'}
                </button>
                <CopyRssButton path="/rss.xml" label="Copy URL" compact />
              </div>
            </div>
          </div>

          {/* Inline Feed Output Directly Below the Cards */}
          <div className="mt-12 border-t border-rule pt-10">
            {selectedFeed === 'wire' ? (
              <ExternalNewsWire items={wireItems} showWireLink={false} />
            ) : (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                      Owner-Updated Feed
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
                      EasiTex Owner Editorial RSS Feed
                    </h2>
                  </div>
                  <LiveWireControls
                    showWireLink={false}
                    label="OWNER FEED"
                    refreshLabel="Refresh Feed"
                  />
                </div>

                {articles.length === 0 && ownerWireItems.length === 0 ? (
                  <div className="mt-8 border border-rule bg-paper px-6 py-10 text-center">
                    <p className="font-serif text-xl font-semibold text-ink">
                      No owner dispatches published yet.
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      Articles published by the EasiTex owner—or RSS feeds routed to the Owner Feed in /admin—appear here automatically.
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                    {ownerWireItems.map((item) => {
                      const href = safeHttpUrl(item.source_url);
                      if (!href) return null;
                      const cleanTitle = decodeHtmlEntities(item.title);
                      const cleanSource = decodeHtmlEntities(item.source_name);
                      return (
                        <article
                          key={`owner-wire-${item.id}`}
                          className="group flex h-full flex-col border border-rule border-l-2 border-l-forest bg-paper p-6 transition-colors hover:border-forest"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-micro uppercase">
                            <span className="border border-forest/30 bg-sagemist px-2.5 py-0.5 text-forest">
                              OWNER FEED · {cleanSource}
                            </span>
                            <span className="text-muted">
                              {item.category} ·{' '}
                              <time dateTime={item.published_at}>{formatTimeAgo(item.published_at)}</time>
                            </span>
                          </div>
                          <h3 className="mt-3 font-serif text-xl font-bold leading-snug tracking-editorial text-ink">
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors group-hover:text-forest"
                            >
                              {cleanTitle}
                            </a>
                          </h3>
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto inline-flex min-h-[36px] items-center pt-4 text-[11px] font-bold tracking-micro uppercase text-forest hover:underline"
                          >
                            Read on Source ↗
                          </a>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
