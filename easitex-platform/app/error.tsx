'use client';

import Link from 'next/link';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-xl rounded-[28px] border border-rule bg-paper p-8 text-center sm:p-10">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            500 · Unexpected Error
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
            Something went wrong on our side
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal">
            We could not complete your request right now. Please try again or return to the homepage.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-[44px] items-center rounded-full bg-forest px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-full border border-rule bg-ivory px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:border-forest hover:bg-sagemist"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
