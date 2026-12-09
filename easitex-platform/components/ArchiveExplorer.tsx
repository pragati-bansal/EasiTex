'use client';

import { useMemo, useState } from 'react';
import ArticleCard from './ArticleCard';
import { CATEGORIES, type Article, type Category } from '@/lib/types';

export default function ArchiveExplorer({
  articles,
  initialQuery = '',
  compact = false,
}: {
  articles: Article[];
  initialQuery?: string;
  compact?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<'All' | Category>('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catMatch = category === 'All' || a.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${a.title} ${a.summary} ${a.author_name} ${a.source_attribution ?? ''} ${a.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, query, category]);

  return (
    <div>
      <div className="border border-rule bg-paper p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label htmlFor="hub-search" className="sr-only">
              Search Knowledge Hub articles
            </label>
            <input
              id="hub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword, regulation, tag, or author…"
              className="min-h-[44px] w-full border border-rule bg-ivory px-4 py-2.5 text-base text-ink placeholder:text-muted focus:border-forest focus:bg-paper focus:outline-none sm:text-sm"
            />
          </div>

          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0"
            role="group"
            aria-label="Filter by category"
          >
            {(['All', ...CATEGORIES] as const).map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c)}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap border px-3.5 py-2 text-[11px] font-semibold tracking-micro uppercase transition-colors lg:min-h-[36px] lg:py-1.5 ${
                    active
                      ? 'border-forest bg-forest text-white'
                      : 'border-rule bg-ivory text-charcoal hover:border-ink hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs font-semibold tracking-micro uppercase text-muted" aria-live="polite">
        Showing {results.length} {results.length === 1 ? 'article' : 'articles'}
      </p>

      {results.length > 0 ? (
        <div
          className={`mt-5 grid grid-cols-1 gap-6 ${
            compact ? 'sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {results.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="mt-8 border border-rule bg-paper p-10 text-center">
          <p className="font-serif text-xl font-semibold text-ink">
            No EasiTex Original posts published yet.
          </p>
          <p className="mt-2 text-sm text-muted">
            Articles published to Supabase will appear here automatically. Live external industry news is shown below.
          </p>
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-rule bg-paper p-10 text-center">
          <p className="font-serif text-xl font-semibold text-ink">No matching articles found.</p>
          <p className="mt-2 text-sm text-muted">
            Clear your search keyword or select All categories to view all published dispatches.
          </p>
        </div>
      )}
    </div>
  );
}
