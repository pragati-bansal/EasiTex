'use client';

import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';

export default function CopyRssButton({
  path = '/rss.xml',
  label = 'Copy Feed URL',
  compact = false,
}: {
  path?: '/rss.xml' | '/api/rss/outbound' | '/rss-wire.xml';
  label?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState(SITE.url);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const fullUrl = `${origin}${path}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy RSS Feed URL:', fullUrl);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={
        compact
          ? 'inline-flex items-center gap-1.5 text-[11px] font-bold tracking-micro uppercase text-[#14532D] hover:underline'
          : 'inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#14532D] bg-[#b0deb6]/45 px-5 py-2 text-xs font-bold tracking-micro uppercase text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white'
      }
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
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      <span>{copied ? 'Copied URL!' : label}</span>
    </button>
  );
}
