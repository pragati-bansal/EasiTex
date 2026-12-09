'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const failSafeRef = useRef<number | null>(null);

  const currentUrlKey = `${pathname}?${searchParams.toString()}`;

  // Complete progress bar whenever route changes
  useEffect(() => {
    if (!active) return;
    setProgress(100);
    const doneTimer = window.setTimeout(() => {
      setActive(false);
      setProgress(0);
    }, 180);
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (failSafeRef.current) window.clearTimeout(failSafeRef.current);
    return () => window.clearTimeout(doneTimer);
  }, [currentUrlKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    function startProgress() {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (failSafeRef.current) window.clearTimeout(failSafeRef.current);

      setActive(true);
      setProgress(25);

      timerRef.current = window.setInterval(() => {
        setProgress((prev) => (prev < 88 ? prev + Math.max(2, (88 - prev) * 0.18) : prev));
      }, 120);

      // Fail-safe reset if navigation was aborted
      failSafeRef.current = window.setTimeout(() => {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setActive(false);
        setProgress(0);
      }, 6000);
    }

    function onDocumentClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') ?? '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        // Skip direct RSS XML endpoints (browser handles them directly)
        if (nextUrl.pathname.endsWith('.xml')) return;
        if (
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search
        ) {
          return;
        }
        startProgress();
      } catch {
        // Ignore malformed URLs
      }
    }

    document.addEventListener('click', onDocumentClick, true);
    return () => {
      document.removeEventListener('click', onDocumentClick, true);
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (failSafeRef.current) window.clearTimeout(failSafeRef.current);
    };
  }, []);

  if (!active && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[200] h-[3px] bg-transparent"
    >
      <div
        className="h-full bg-forest transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
