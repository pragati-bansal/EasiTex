'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import WatchDemoButton from '@/components/WatchDemoButton';
import WireImage from '@/components/WireImage';

interface HeroSlide {
  id: string;
  heroSrc: string;
  heroFallback: string;
  heroAlt: string;
  previewSrc: string;
  previewFallback: string;
  previewAlt: string;
  previewTitle: string;
  previewSubtitle: string;
  previewHref: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'compliance',
    heroSrc: '/images/panoramic-looms.jpg',
    heroFallback: '/images/collage-handloom.jpg',
    heroAlt: 'Precision textile looms weaving sustainable natural yarn on a modern mill floor',
    previewSrc: '/images/collage-cotton.jpg',
    previewFallback: '/images/panoramic-cotton.jpg',
    previewAlt: 'Raw organic cotton bolls showcasing natural unbleached fibre provenance',
    previewTitle: 'Compliance SaaS & EU DPP',
    previewSubtitle: 'Precision. Traceability. Export readiness.',
    previewHref: '/compliance-saas',
  },
  {
    id: 'traceability',
    heroSrc: '/images/panoramic-mill.jpg',
    heroFallback: '/images/collage-beaming.jpg',
    heroAlt: 'Industrial textile warp beaming lines running high-density dyed yarn',
    previewSrc: '/images/collage-handloom.jpg',
    previewFallback: '/images/panoramic-looms.jpg',
    previewAlt: 'Artisan weaving natural yarn on a traditional wooden handloom',
    previewTitle: 'Supply-Chain Traceability',
    previewSubtitle: 'Ginning to export. Verified mass balance.',
    previewHref: '/solutions#traceability',
  },
  {
    id: 'climate-tech',
    heroSrc: '/images/panoramic-inspection.jpg',
    heroFallback: '/images/collage-garment.jpg',
    heroAlt: 'Textile quality inspection and garment production for verified compliance',
    previewSrc: '/images/collage-warp.jpg',
    previewFallback: '/images/panoramic-inspection.jpg',
    previewAlt: 'Hands crafting intricate woven textile motifs on stretched warp threads',
    previewTitle: 'Climate-Tech & NIR Verification',
    previewSubtitle: 'Material authenticity. Primary mill LCA.',
    previewHref: '/climate-tech',
  },
];

export default function HomeHeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative border-b border-rule bg-ivory pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* SVG clipPath for the signature smooth bottom-left concave cutout on desktop */}
        <svg className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
          <defs>
            <clipPath id="easitex-hero-notch" clipPathUnits="objectBoundingBox">
              <path d="M 0.045,0 L 0.955,0 Q 1,0 1,0.055 L 1,0.945 Q 1,1 0.955,1 L 0.255,1 Q 0.21,1 0.21,0.945 L 0.21,0.805 C 0.21,0.705 0.16,0.655 0.085,0.61 C 0.025,0.575 0,0.535 0,0.46 L 0,0.055 Q 0,0 0.045,0 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* LEFT COLUMN: Editorial Headline + CTA + Bottom-Left Feature Preview Card */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:min-h-[510px]">
            <div>
              <h1 className="font-serif text-3xl font-bold leading-[1.13] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]">
                Making the Textile Industry More Transparent, Compliant and Sustainable.
              </h1>

              <p className="mt-4 max-w-md text-sm leading-[1.7] text-charcoal sm:text-[15px]">
                Unifying EU Digital Product Passports, mill-level traceability, and real-time regulatory intelligence for global textile exports.
              </p>

              {/* Primary Pill CTA (with integrated circular arrow badge) + Watch Demo */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/sustainability-score"
                  className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-forest py-1.5 pl-6 pr-2 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
                >
                  <span>Sustainability Score</span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </Link>

                <WatchDemoButton label="Watch Product Demo" variant="outline" />
              </div>
            </div>

            {/* Bottom-Left Feature Preview Card (matches reference card placement & clean caption) */}
            <div className="mt-10 lg:mt-12">
              <Link
                href={current.previewHref}
                className="group block max-w-[300px]"
              >
                <div className="overflow-hidden rounded-2xl border border-rule bg-newsprint aspect-[16/10]">
                  <WireImage
                    key={current.previewSrc}
                    src={current.previewSrc}
                    fallbackSrc={current.previewFallback}
                    alt={current.previewAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h2 className="mt-3.5 font-serif text-lg font-bold leading-snug text-ink transition-colors group-hover:text-forest sm:text-xl">
                  {current.previewTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {current.previewSubtitle}
                </p>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Large Rounded Showcase Image with Concave Notch + Circular Stamp + Progress Indicators */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Main Hero Visual Frame */}
              <div className="relative overflow-hidden rounded-[24px] bg-newsprint aspect-[4/3] sm:aspect-[16/11] lg:hidden">
                <WireImage
                  key={`mobile-${current.heroSrc}`}
                  src={current.heroSrc}
                  fallbackSrc={current.heroFallback}
                  alt={current.heroAlt}
                  className="h-full w-full object-cover transition-opacity duration-500"
                />
              </div>

              <div
                className="relative hidden overflow-hidden bg-newsprint aspect-[6/5] max-h-[540px] w-full lg:block"
                style={{ clipPath: 'url(#easitex-hero-notch)' }}
              >
                <WireImage
                  key={`desktop-${current.heroSrc}`}
                  src={current.heroSrc}
                  fallbackSrc={current.heroFallback}
                  alt={current.heroAlt}
                  className="h-full w-full object-cover transition-transform duration-700"
                />
              </div>

              {/* Circular Stamp Badge nestled inside the bottom-left concave cutout */}
              <Link
                href="/solutions"
                aria-label="Explore EasiTex Solutions"
                className="group absolute -bottom-6 right-4 z-10 flex h-32 w-32 items-center justify-center lg:bottom-4 lg:left-[-0.75rem] lg:right-auto lg:h-36 lg:w-36"
              >
                {/* Rotating Circular Text Ring */}
                <svg
                  viewBox="0 0 140 140"
                  className="h-full w-full animate-[spin_24s_linear_infinite] text-ink motion-reduce:animate-none"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="easitex-stamp-ring"
                      d="M 70, 70 m -53, 0 a 53,53 0 1,1 106,0 a 53,53 0 1,1 -106,0"
                    />
                  </defs>
                  <text className="fill-current font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em]">
                    <textPath
                      href="#easitex-stamp-ring"
                      startOffset="0%"
                      textLength="322"
                      lengthAdjust="spacing"
                    >
                      EU ESPR READY • TRACEABILITY • COMPLIANCE •
                    </textPath>
                  </text>
                </svg>

                {/* Inner Solid Disc */}
                <span className="absolute flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full bg-ink text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-forest lg:h-[84px] lg:w-[84px]">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mb-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                  <span className="text-[11px] font-semibold tracking-wide">
                    Explore
                  </span>
                </span>
              </Link>
            </div>

            {/* Bottom-Right Carousel Progress Indicator Bars */}
            <div
              className="mt-7 flex items-center justify-center gap-2 lg:mt-5 lg:justify-end lg:pr-2"
              role="tablist"
              aria-label="Hero showcase slides"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.previewTitle}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-12 bg-forest'
                        : 'w-6 bg-rule hover:bg-muted/60'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
