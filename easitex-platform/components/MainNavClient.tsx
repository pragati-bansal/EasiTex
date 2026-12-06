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
  { href: '/sustainability-score', label: 'Sustainability Scorer' },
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
  const [rssMenuOpen, setRssMenuOpen] = useState(false);
  const [copiedFeed, setCopiedFeed] = useState<'editorial' | 'wire' | null>(null);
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
    setMobileOpen(false);
    router.push(`/knowledge-hub?q=${encodeURIComponent(trimmed)}`);
  }

  async function copyFeedUrl(path: '/rss.xml' | '/rss-wire.xml', kind: 'editorial' | 'wire') {
    const feedUrl = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopiedFeed(kind);
      setTimeout(() => setCopiedFeed(null), 2000);
    } catch {
      window.prompt('Copy EasiTex RSS Feed URL:', feedUrl);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-10">
        {/* Left: EasiTex Serif Wordmark & Brand Mark */}
        <Link href="/" className="flex min-h-[44px] shrink-0 items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center bg-forest text-white">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" />
              <path d="M8 4v16M16 4v16" stroke="#b0deb6" strokeWidth="1.6" />
            </svg>
          </span>
          <span className="font-serif text-2xl font-bold leading-none tracking-editorial text-ink">
            {SITE.name}
          </span>
        </Link>

        {/* Center Desktop Links (1024px+) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap border-b px-1.5 py-2 text-[12px] font-medium transition-colors xl:px-2 xl:text-[13px] ${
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

        {/* Right Controls (Unboxed Editorial Style) */}
        <div className="flex shrink-0 items-center gap-2.5 xl:gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setRssMenuOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label="Search Knowledge Hub"
            aria-expanded={searchOpen}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap text-xs font-medium text-charcoal transition-colors hover:text-forest lg:min-h-[36px] lg:min-w-0 lg:px-1.5"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="hidden 2xl:inline">Search</span>
          </button>

          {/* Compact RSS Icon (<1024px) */}
          <a
            href="/rss.xml"
            aria-label="RSS 2.0 Feed"
            title="EasiTex Editorial RSS (/rss.xml)"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-forest transition-colors hover:text-ink lg:hidden"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
              <circle cx="5" cy="19" r="1.5" fill="currentColor" />
            </svg>
          </a>

          {/* Desktop RSS Feeds Dropdown */}
          <div className="relative hidden shrink-0 border-l border-rule pl-3 lg:block">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setRssMenuOpen((prev) => !prev);
              }}
              aria-expanded={rssMenuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold tracking-micro uppercase text-forest transition-colors hover:text-ink"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
                <circle cx="5" cy="19" r="1.5" fill="currentColor" />
              </svg>
              <span>RSS Feeds</span>
              <span aria-hidden="true" className="text-[9px]">
                ▾
              </span>
            </button>

            {rssMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full z-50 mt-3 w-80 border border-rule bg-ivory p-4 shadow-sm"
              >
                <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
                  Dual RSS Architecture
                </p>
                <div className="mt-3 divide-y divide-rule border-y border-rule">
                  <div className="py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href="/knowledge-hub#textile-wire"
                        onClick={() => setRssMenuOpen(false)}
                        className="text-xs font-semibold text-ink hover:text-forest"
                      >
                        1. Inbound Live Wire
                      </Link>
                      <button
                        type="button"
                        onClick={() => copyFeedUrl('/rss-wire.xml', 'wire')}
                        className="shrink-0 text-[10px] font-semibold tracking-micro uppercase text-forest hover:underline"
                      >
                        {copiedFeed === 'wire' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Aggregated real-time news from global textile sources (`/rss-wire.xml`).
                    </p>
                  </div>

                  <div className="py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="/rss.xml"
                        onClick={() => setRssMenuOpen(false)}
                        className="text-xs font-semibold text-ink hover:text-forest"
                      >
                        2. Outbound Partner Feed (/rss.xml)
                      </a>
                      <button
                        type="button"
                        onClick={() => copyFeedUrl('/rss.xml', 'editorial')}
                        className="shrink-0 text-[10px] font-semibold tracking-micro uppercase text-forest hover:underline"
                      >
                        {copiedFeed === 'editorial' ? 'Copied' : 'Copy Feed URL'}
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted">
                      CORS-open RSS 2.0 feed for external partner websites to pull EasiTex news.
                    </p>
                  </div>
                </div>
                <Link
                  href="/rss-feeds"
                  onClick={() => setRssMenuOpen(false)}
                  className="mt-3 inline-block text-[11px] font-semibold tracking-micro uppercase text-forest hover:underline"
                >
                  Integration Instructions &amp; Previews →
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/compliance-saas#demo"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-sage px-4 py-1.5 text-[11px] font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-forest hover:text-white lg:inline-flex"
          >
            Request Demo
          </Link>

          {/* Mobile/Tablet Hamburger Button (<1024px) */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setRssMenuOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-charcoal lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Unboxed Search Strip */}
      {searchOpen && (
        <div className="border-t border-rule bg-ivory">
          <div className="mx-auto max-w-[1320px] px-4 py-5 sm:px-6 lg:px-10">
            <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
                className="min-h-[44px] w-full flex-1 border-b border-ink/40 bg-transparent px-1 py-2 text-base text-ink placeholder:text-muted focus:border-forest focus:outline-none sm:text-sm"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="min-h-[44px] rounded-full bg-forest px-5 py-2 text-xs font-semibold tracking-micro uppercase text-white hover:bg-ink"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSearchOpen(false);
                  }}
                  className="min-h-[44px] px-3 py-2 text-xs font-medium tracking-micro uppercase text-muted hover:text-ink"
                >
                  Close
                </button>
              </div>
            </form>

            {query.trim().length > 0 && (
              <div className="mt-5 border-t border-rule pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                  <span className="font-semibold tracking-micro uppercase">
                    {matches.length} {matches.length === 1 ? 'match' : 'matches'}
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
                  <ul className="mt-4 grid grid-cols-1 gap-6 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
                    {matches.map((a) => (
                      <li key={a.id} className="pt-3 sm:border-l sm:border-rule sm:pl-4 sm:pt-0">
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
                        <p className="mt-1 text-xs text-muted">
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

      {/* Mobile / Tablet Drawer (<1024px) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-61px)] overflow-y-auto border-t border-rule bg-ivory px-4 py-6 sm:px-6 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-rule border-y border-rule">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between py-3 text-base font-medium ${
                    active ? 'font-semibold text-forest' : 'text-charcoal hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs text-muted">
                    →
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-2 border-b border-rule pb-4 text-xs">
              <div className="flex items-center justify-between">
                <a href="/rss.xml" className="font-semibold text-forest hover:underline">
                  Outbound Partner Feed (/rss.xml)
                </a>
                <button
                  type="button"
                  onClick={() => copyFeedUrl('/rss.xml', 'editorial')}
                  className="text-[11px] font-semibold tracking-micro uppercase text-charcoal"
                >
                  {copiedFeed === 'editorial' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="flex items-center justify-between">
                <a href="/rss-wire.xml" className="font-semibold text-forest hover:underline">
                  Inbound Live Wire (/rss-wire.xml)
                </a>
                <button
                  type="button"
                  onClick={() => copyFeedUrl('/rss-wire.xml', 'wire')}
                  className="text-[11px] font-semibold tracking-micro uppercase text-charcoal"
                >
                  {copiedFeed === 'wire' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <Link
                href="/rss-feeds"
                onClick={() => setMobileOpen(false)}
                className="pt-1 text-[11px] font-semibold tracking-micro uppercase text-ink hover:text-forest"
              >
                Partner RSS Integration Guide →
              </Link>
            </div>
            <Link
              href="/compliance-saas#demo"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-sage px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-ink hover:bg-forest hover:text-white"
            >
              Request Demo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
