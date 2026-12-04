'use client';

import { useMemo, useState } from 'react';
import ArticleCard from './ArticleCard';
import { CATEGORIES, type Article, type Category } from '@/lib/types';

export default function ArchiveExplorer({
  articles,
  initialQuery = '',
}: {
  articles: Article[];
  initialQuery?: string;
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
      <div className="border border-rule bg-paper p-5 sm:p-6">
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
              className="w-full border border-rule bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-forest focus:bg-paper focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {(['All', ...CATEGORIES] as const).map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c)}
                  className={`border px-3 py-1.5 text-[11px] font-semibold tracking-micro uppercase transition-colors ${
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
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-rule bg-paper p-10 text-center">
          <p className="font-serif text-xl font-semibold text-ink">No matching articles found.</p>
          <p className="mt-2 text-sm text-muted">
            Clear your search keyword or select All categories to view the complete research library.
          </p>
        </div>
      )}
    </div>
  );
}
