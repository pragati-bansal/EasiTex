'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState, type FormEvent } from 'react';
import { formatDate } from '@/lib/format';
import { SITE } from '@/lib/site';
import type { Article } from '@/lib/types';

export type SearchableArticle = Pick<
  Article,
  'id' | 'slug' | 'title' | 'summary' | 'category' | 'tags' | 'author_name' | 'published_at' | 'read_time_minutes'
>;

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/knowledge-hub', label: 'Knowledge Hub' },
  { href: '/compliance-saas', label: 'Compliance SaaS' },
  { href: '/climate-tech', label: 'Climate-Tech' },
  { href: '/blueprints', label: 'Blueprints' },
  { href: '/about', label: 'About' },
];

export default function MainNavClient({ articles }: { articles: SearchableArticle[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedRss, setCopiedRss] = useState(false);
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return articles
      .filter((a) =>
        `${a.title} ${a.summary} ${a.category} ${a.author_name} ${a.tags.join(' ')}`
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [articles, query]);

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setQuery('');
    setSearchOpen(false);
    router.push(`/knowledge-hub?q=${encodeURIComponent(trimmed)}`);
  }

  async function copyFeedUrl() {
    const feedUrl = `${window.location.origin}/rss.xml`;
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopiedRss(true);
      setTimeout(() => setCopiedRss(false), 2000);
    } catch {
      window.prompt('Copy EasiTex RSS Feed URL:', feedUrl);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        {/* Left: EasiTex Brand Logo & Wordmark */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border border-forest bg-forest text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" />
              <path d="M8 4v16M16 4v16" stroke="#b0deb6" strokeWidth="1.6" />
            </svg>
          </span>
          <span className="font-serif text-2xl font-bold leading-none tracking-editorial text-ink">
            {SITE.name}
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'border-forest font-semibold text-forest'
                    : 'border-transparent text-charcoal hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search + RSS Feed + Copy URL + Request Demo */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search Knowledge Hub"
            aria-expanded={searchOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-ivory text-charcoal transition-colors hover:border-ink hover:text-ink"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <div className="hidden items-center border border-rule bg-ivory sm:flex">
            <a
              href="/rss.xml"
              title="RSS 2.0 Feed (/rss.xml)"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold tracking-micro uppercase text-forest transition-colors hover:bg-sagemist"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
                <circle cx="5" cy="19" r="1.5" fill="currentColor" />
              </svg>
              RSS
            </a>
            <button
              type="button"
              onClick={copyFeedUrl}
              aria-live="polite"
              title="Copy RSS Feed URL"
              className="border-l border-rule px-2.5 py-2 text-[11px] font-medium tracking-micro uppercase text-muted transition-colors hover:bg-white hover:text-ink"
            >
              {copiedRss ? 'Copied' : 'Copy URL'}
            </button>
          </div>

          <Link
            href="/compliance-saas#demo"
            className="hidden bg-forest px-4 py-2 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink sm:inline-flex"
          >
            Request Demo
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-ivory text-charcoal xl:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Expandable Search Drawer */}
      {searchOpen && (
        <div className="border-t border-rule bg-ivory">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-8">
            <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-center gap-3">
              <label htmlFor="global-search" className="sr-only">
                Search Knowledge Hub articles
              </label>
              <input
                id="global-search"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search regulations, EU DPP, ZLD, GOTS, traceability…"
                className="min-w-[240px] flex-1 border border-rule bg-white px-4 py-2 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none"
              />
              <button
                type="submit"
                className="bg-ink px-4 py-2 text-xs font-semibold tracking-micro uppercase text-white hover:bg-forest"
              >
                Search Hub
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
                className="border border-rule bg-white px-3 py-2 text-xs font-medium tracking-micro uppercase text-muted hover:text-ink"
              >
                Close
              </button>
            </form>

            {query.trim().length > 0 && (
              <div className="mt-4 border-t border-rule pt-4">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-semibold tracking-micro uppercase">
                    {matches.length} {matches.length === 1 ? 'match' : 'matches'} in Knowledge Hub
                  </span>
                  <Link
                    href={`/knowledge-hub?q=${encodeURIComponent(query.trim())}`}
                    onClick={() => {
                      setQuery('');
                      setSearchOpen(false);
                    }}
                    className="font-semibold text-forest hover:underline"
                  >
                    View all results →
                  </Link>
                </div>
                {matches.length > 0 ? (
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((a) => (
                      <li key={a.id} className="border border-rule bg-white p-3.5">
                        <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                          {a.category}
                        </p>
                        <Link
                          href={`/article/${a.slug}`}
                          onClick={() => {
                            setQuery('');
                            setSearchOpen(false);
                          }}
                          className="mt-1 block font-serif text-base font-semibold leading-snug text-ink hover:text-forest"
                        >
                          {a.title}
                        </Link>
                        <p className="mt-1.5 text-xs text-muted">
                          {formatDate(a.published_at)} · {a.read_time_minutes} min read
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">No articles match that keyword yet.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-rule bg-paper px-4 py-4 xl:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-l-2 px-3 py-2 text-sm font-medium ${
                    active
                      ? 'border-forest bg-sagemist font-semibold text-forest'
                      : 'border-transparent text-charcoal hover:bg-ivory'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-rule pt-3">
              <a
                href="/rss.xml"
                className="border border-rule bg-ivory px-3 py-2 text-xs font-semibold tracking-micro uppercase text-forest"
              >
                RSS Feed
              </a>
              <button
                type="button"
                onClick={copyFeedUrl}
                className="border border-rule bg-ivory px-3 py-2 text-xs font-medium tracking-micro uppercase text-charcoal"
              >
                {copiedRss ? 'Feed URL Copied' : 'Copy RSS URL'}
              </button>
              <Link
                href="/compliance-saas#demo"
                onClick={() => setMobileOpen(false)}
                className="ml-auto bg-forest px-4 py-2 text-xs font-semibold tracking-micro uppercase text-white"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
