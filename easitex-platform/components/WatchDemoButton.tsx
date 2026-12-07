'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function WatchDemoButton({
  label = 'Watch Product Demo',
  variant = 'outline',
  className = '',
  onClickBeforeOpen,
}: {
  label?: string;
  variant?: 'outline' | 'nav' | 'primary';
  className?: string;
  onClickBeforeOpen?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const variantClasses =
    variant === 'nav'
      ? 'inline-flex shrink-0 whitespace-nowrap rounded-full bg-sage px-4 py-1.5 text-[11px] font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-forest hover:text-white'
      : variant === 'primary'
        ? 'inline-flex min-h-[44px] items-center justify-center rounded-full bg-forest px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink'
        : 'inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink bg-ivory px-6 py-2.5 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist';

  const modal =
    open && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4"
            onClick={() => setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="watch-demo-modal-title"
              className="w-full max-w-3xl overflow-hidden border border-ink/20 bg-ivory p-5 sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                    EasiTex Hardware &amp; Software
                  </p>
                  <h2
                    id="watch-demo-modal-title"
                    className="mt-1 font-serif text-xl font-bold text-ink sm:text-2xl"
                  >
                    Handheld Fibre Scanner Product Demo
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="min-h-[44px] shrink-0 px-3 text-xs font-semibold tracking-micro uppercase text-muted hover:text-ink"
                >
                  Close ✕
                </button>
              </div>

              <div className="mt-5">
                {videoError ? (
                  <div className="flex aspect-video w-full flex-col items-center justify-center border border-rule bg-paper p-6 text-center">
                    <p className="font-serif text-lg font-bold text-ink sm:text-xl">
                      Product demo video not uploaded yet
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal">
                      Place the scanner walkthrough MP4 at{' '}
                      <code className="border border-rule bg-ivory px-1.5 py-0.5 text-xs font-semibold text-ink">
                        /videos/easitex-scanner-demo.mp4
                      </code>{' '}
                      to play it here.
                    </p>
                  </div>
                ) : (
                  <video
                    src="/videos/easitex-scanner-demo.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => setVideoError(true)}
                    className="aspect-video w-full bg-ink"
                  >
                    Your browser does not support HTML5 video playback.
                  </video>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          onClickBeforeOpen?.();
          setVideoError(false);
          setOpen(true);
        }}
        className={`${variantClasses} ${className}`.trim()}
      >
        {label}
      </button>
      {modal}
    </>
  );
}
