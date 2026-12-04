'use client';

import { useState } from 'react';

export default function ShareButton({ title }: { title?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy article link:', url);
    }
  }

  async function nativeShare() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: title ?? document.title, url: window.location.href });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy.
      }
    }
    await copyLink();
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={copyLink}
        aria-live="polite"
        className="border border-rule bg-white px-3 py-1.5 text-xs font-medium tracking-micro uppercase text-charcoal transition-colors hover:border-ink hover:text-ink"
      >
        {copied ? 'Link Copied' : 'Copy Link'}
      </button>
      <button
        type="button"
        onClick={nativeShare}
        className="border border-rule bg-white px-3 py-1.5 text-xs font-medium tracking-micro uppercase text-charcoal transition-colors hover:border-ink hover:text-ink"
      >
        Share
      </button>
    </div>
  );
}
