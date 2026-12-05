'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

export default function LiveWireControls({
  showWireLink = true,
  label = 'LIVE WIRE',
  refreshLabel = 'Refresh Feed',
  wireLinkLabel = 'Wire RSS (/rss-wire.xml) →',
}: {
  showWireLink?: boolean;
  label?: string;
  refreshLabel?: string;
  wireLinkLabel?: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function refreshWire() {
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3.5 text-xs font-bold tracking-micro uppercase">
      <span className="inline-flex items-center gap-2 text-[#14532D]">
        <span className="inline-block h-2 w-2 rounded-full bg-[#14532D]" aria-hidden="true" />
        {label}
      </span>

      <span className="text-[#18181B]/25" aria-hidden="true">
        /
      </span>

      <button
        type="button"
        onClick={refreshWire}
        disabled={isPending}
        className="inline-flex min-h-[34px] items-center gap-1.5 border-b border-[#18181B]/45 py-0.5 font-bold text-[#18181B] transition-colors hover:border-[#14532D] hover:text-[#14532D] disabled:opacity-60"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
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
          <span className="text-[#18181B]/25" aria-hidden="true">
            /
          </span>
          <a href="/rss-wire.xml" className="font-bold text-[#14532D] hover:underline">
            {wireLinkLabel}
          </a>
        </>
      )}
    </div>
  );
}
