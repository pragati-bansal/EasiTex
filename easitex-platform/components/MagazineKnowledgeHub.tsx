'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatDate } from '@/lib/format';
import { safeMediaUrl } from '@/lib/safe-url';
import { CATEGORIES, type Article, type Category } from '@/lib/types';

export default function MagazineKnowledgeHub({ articles }: { articles: Article[] }) {
  const [selected, setSelected] = useState<'All' | Category>('All');

  const visible = useMemo(() => {
    const filtered =
      selected === 'All' ? articles : articles.filter((a) => a.category === selected);
    return filtered.slice(0, 4);
  }, [articles, selected]);

  const lead = visible[0];
  const dispatches = visible.slice(1, 4);
  const leadCover = lead ? safeMediaUrl(lead.cover_image_url) : null;

  return (
    <div>
      {/* Header + Horizontally Scrollable Category Tabs */}
      <div className="border-b border-ink pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Knowledge Hub · Industry Publication
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Research, Regulatory Briefings &amp; Mill Intelligence
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold tracking-micro uppercase">
            <a href="/rss.xml" className="text-forest hover:underline">
              Subscribe via RSS (/rss.xml)
            </a>
            <span className="text-rule" aria-hidden="true">
              |
            </span>
            <Link href="/knowledge-hub" className="text-ink hover:text-forest hover:underline">
              Explore Full Knowledge Hub →
            </Link>
          </div>
        </div>

        <div
          className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0"
          role="group"
          aria-label="Filter Knowledge Hub dispatches"
        >
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(cat)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap border px-3.5 py-2 text-xs font-semibold tracking-micro uppercase transition-colors lg:min-h-[36px] lg:py-1.5 ${
                  active
                    ? 'border-forest bg-forest text-white'
                    : 'border-rule bg-paper text-charcoal hover:border-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1 Prominent Lead Article + 3 Recent Industry Dispatches */}
      {articles.length === 0 ? (
        <div className="mt-8 border border-rule bg-paper px-6 py-10 text-center">
          <p className="font-serif text-xl font-bold text-ink">
            No EasiTex Original briefs published yet.
          </p>
          <p className="mt-2 text-sm text-muted">
            Published articles from Supabase will appear here automatically and syndicate to{' '}
            <a href="/rss.xml" className="font-semibold text-forest hover:underline">
              /rss.xml
            </a>
            .
          </p>
        </div>
      ) : visible.length === 0 ? (
        <div className="border border-rule bg-paper px-6 py-12 text-center">
          <p className="font-serif text-xl text-ink">No published dispatches in {selected} yet.</p>
          <button
            type="button"
            onClick={() => setSelected('All')}
            className="mt-3 min-h-[44px] text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
          >
            Show All Dispatches
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 border border-ink/15 bg-paper p-5 sm:p-8 lg:grid-cols-[1.35fr_1fr]">
          {/* Lead Article */}
          {lead && (
            <article className="min-w-0 lg:border-r lg:border-rule lg:pr-10">
              {leadCover && (
                <Link
                  href={`/knowledge-hub/${lead.slug}`}
                  className="mb-5 block aspect-[16/9] w-full overflow-hidden border border-rule bg-ivory"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={leadCover}
                    alt={lead.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.01]"
                    referrerPolicy="no-referrer"
                  />
                </Link>
              )}
              <span className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                {lead.category}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-bold leading-[1.15] tracking-editorial text-ink sm:text-3xl">
                <Link href={`/knowledge-hub/${lead.slug}`} className="hover:text-forest">
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-charcoal">{lead.summary}</p>
              <p className="mt-4 text-xs text-muted">
                <span className="font-semibold text-ink">By {lead.author_name}</span>
                {' · '}
                <time dateTime={lead.published_at ?? undefined}>
                  {formatDate(lead.published_at)}
                </time>
                {' · '}
                {lead.read_time_minutes} min read
              </p>
            </article>
          )}

          {/* 3 Recent Dispatches Separated by 1px Hairline Rules */}
          <div className="flex min-w-0 flex-col divide-y divide-rule border-t border-rule lg:border-t-0">
            {dispatches.map((item, idx) => (
              <article key={item.id} className={idx === 0 ? 'pb-6 pt-6 lg:pt-0' : 'py-6'}>
                <span className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug tracking-editorial text-ink">
                  <Link href={`/knowledge-hub/${item.slug}`} className="hover:text-forest">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal">
                  {item.summary}
                </p>
                <p className="mt-2.5 text-xs text-muted">
                  <span className="font-medium text-ink">{item.author_name}</span>
                  {' · '}
                  <time dateTime={item.published_at ?? undefined}>
                    {formatDate(item.published_at)}
                  </time>
                  {' · '}
                  {item.read_time_minutes} min read
                </p>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
