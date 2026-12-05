'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

export default function LiveWireControls({ showWireLink = true }: { showWireLink?: boolean }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function refreshWire() {
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold tracking-micro uppercase">
      <span className="inline-flex items-center gap-1.5 text-forest">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
        LIVE WIRE
      </span>

      <span className="text-ink/20" aria-hidden="true">
        /
      </span>

      <button
        type="button"
        onClick={refreshWire}
        disabled={isPending}
        className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-ink/30 py-1 text-ink transition-colors hover:border-forest hover:text-forest disabled:opacity-60"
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
        {isPending ? 'Refreshing…' : 'Refresh Feed'}
      </button>

      {showWireLink && (
        <>
          <span className="text-ink/20" aria-hidden="true">
            /
          </span>
          <a href="/rss-wire.xml" className="text-forest hover:underline">
            Wire RSS (/rss-wire.xml) →
          </a>
        </>
      )}
    </div>
  );
}
