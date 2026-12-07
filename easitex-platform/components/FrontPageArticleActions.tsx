'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { safeHttpUrl } from '@/lib/safe-url';
import { SITE } from '@/lib/site';

const STORAGE_KEY = 'easitex_bookmarked_items';

function readBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function FrontPageArticleActions({
  slug,
  internalHref,
  externalUrl,
  title,
  readLabel,
}: {
  slug?: string;
  internalHref?: string;
  externalUrl?: string;
  title: string;
  readLabel?: string;
}) {
  const safeExternal = safeHttpUrl(externalUrl);
  const articlePath = internalHref ?? (slug ? `/knowledge-hub/${encodeURIComponent(slug)}` : '/');
  const bookmarkKey = safeExternal ?? slug ?? title;
  const ctaText = readLabel ?? (safeExternal ? 'READ ON SOURCE ↗' : 'READ BRIEF →');

  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState(SITE.url);

  useEffect(() => {
    setOrigin(window.location.origin);
    setBookmarked(readBookmarks().includes(bookmarkKey));
  }, [bookmarkKey]);

  const shareUrl = safeExternal ?? `${origin}${articlePath}`;

  function toggleBookmark() {
    const current = readBookmarks();
    const exists = current.includes(bookmarkKey);
    const next = exists ? current.filter((s) => s !== bookmarkKey) : [...current, bookmarkKey];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    setBookmarked(!exists);
  }

  async function handleShareOrCopy() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
        return;
      } catch {
        // Fall back to clipboard copy if dismissed or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy URL:', shareUrl);
    }
  }

  const iconBtn =
    'inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#18181B]/75 bg-paper px-2.5 py-1 text-[11px] font-bold text-[#18181B] transition-colors hover:border-[#14532D] hover:bg-[#b0deb6]/35 hover:text-[#14532D]';

  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
      <div className="relative flex flex-wrap items-center gap-1.5">
        {/* Bookmark */}
        <button
          type="button"
          onClick={toggleBookmark}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? `Remove bookmark for ${title}` : `Bookmark ${title}`}
          title={bookmarked ? 'Bookmarked' : 'Bookmark'}
          className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
            bookmarked
              ? 'border-[#14532D] bg-[#b0deb6]/55 text-[#14532D]'
              : 'border-[#18181B]/75 bg-paper text-[#18181B] hover:border-[#14532D] hover:bg-[#b0deb6]/35 hover:text-[#14532D]'
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={bookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
        </button>

        {/* LinkedIn Share */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share ${title} on LinkedIn`}
          title="Share on LinkedIn"
          className={iconBtn}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.36 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
          </svg>
          <span>LinkedIn</span>
        </a>

        {/* X / Twitter Share */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share ${title} on X`}
          title="Share on X"
          className={iconBtn}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>X</span>
        </a>

        {/* Native Share / Copy Link */}
        <button
          type="button"
          onClick={handleShareOrCopy}
          aria-label={`Share or copy link for ${title}`}
          title="Share or copy link"
          className={iconBtn}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span>{copied ? 'Copied!' : 'Share'}</span>
        </button>
      </div>

      {safeExternal ? (
        <a
          href={safeExternal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold tracking-micro uppercase text-[#14532D] hover:underline"
        >
          {ctaText}
        </a>
      ) : (
        <Link
          href={articlePath}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold tracking-micro uppercase text-[#14532D] hover:underline"
        >
          {ctaText}
        </Link>
      )}
    </div>
  );
}
