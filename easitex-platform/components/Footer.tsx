import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="grid gap-10 border-b border-rule pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-serif text-2xl font-bold tracking-editorial text-ink">
              {SITE.name}
            </Link>
            <p className="mt-2 text-[11px] font-semibold tracking-micro uppercase text-forest">
              {SITE.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.description}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">Platform</p>
            <ul className="mt-3 space-y-2.5 text-sm text-charcoal">
              <li>
                <Link href="/" className="hover:text-forest">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-forest">
                  Solutions Overview
                </Link>
              </li>
              <li>
                <Link href="/compliance-saas" className="hover:text-forest">
                  Compliance SaaS
                </Link>
              </li>
              <li>
                <Link href="/climate-tech" className="hover:text-forest">
                  Climate-Tech Innovation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">
              Intelligence
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-charcoal">
              <li>
                <Link href="/knowledge-hub" className="hover:text-forest">
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link href="/blueprints" className="hover:text-forest">
                  Material Blueprints
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="font-semibold text-forest hover:underline">
                  RSS 2.0 Feed (/rss.xml)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">Company</p>
            <ul className="mt-3 space-y-2.5 text-sm text-charcoal">
              <li>
                <Link href="/about" className="hover:text-forest">
                  About EasiTex
                </Link>
              </li>
              <li>
                <Link href="/compliance-saas#demo" className="hover:text-forest">
                  Request Demo
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-forest">
                  Editorial Desk (/admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Global &amp; Indian Sustainable Textile Intelligence.
          </p>
          <p className="tracking-micro uppercase">www.easitex.online</p>
        </div>
      </div>
    </footer>
  );
}
