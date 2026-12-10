'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FAF9F5] text-[#18181B] antialiased">
        <main className="flex min-h-screen items-center justify-center px-4 py-16">
          <div className="max-w-lg rounded-[28px] border border-[#E4E2DA] bg-white p-8 text-center sm:p-10">
            <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#14532D]">
              500 · Service Interruption
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold text-[#18181B]">
              We encountered an unexpected error
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A]">
              Please try reloading this view or return to the home page.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#14532D] px-6 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-white hover:bg-[#18181B]"
              >
                Reload View
              </button>
              <a
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#E4E2DA] bg-[#FAF9F5] px-6 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#18181B]"
              >
                Home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
