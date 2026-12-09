'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

export default function LiveWireControls({
  showWireLink = true,
  label = 'LIVE WIRE',
  refreshLabel = 'Refresh Feed',
  wireLinkLabel = 'LIVE FEED ↗',
}: {
  showWireLink?: boolean;
  label?: string;
  refreshLabel?: string;
  wireLinkLabel?: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function refreshWire() {
    startTransition(async () => {
      await fetch('/api/wire/refresh', { method: 'POST' }).catch(() => null);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold tracking-micro uppercase">
      <span className="inline-flex items-center gap-2 text-[#14532D]">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#14532D]" aria-hidden="true" />
        {label}
      </span>

      <span className="h-3 w-px bg-[#18181B]/15" aria-hidden="true" />

      <button
        type="button"
        onClick={refreshWire}
        disabled={isPending}
        className="inline-flex min-h-[32px] items-center gap-1.5 border-b border-[#18181B]/30 py-0.5 font-semibold text-[#18181B] transition-colors hover:border-[#14532D] hover:text-[#14532D] disabled:opacity-60"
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
        {isPending ? 'Refreshing…' : refreshLabel}
      </button>

      {showWireLink && (
        <>
          <span className="h-3 w-px bg-[#18181B]/15" aria-hidden="true" />
          <a
            href="/rss-wire.xml"
            aria-label="Subscribe to EasiTex Live Textile Wire RSS feed"
            className="font-semibold text-[#14532D] transition-colors hover:text-[#18181B] hover:underline"
          >
            {wireLinkLabel}
          </a>
        </>
      )}
    </div>
  );
}
