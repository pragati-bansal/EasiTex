import Link from 'next/link';
import InquiryForm from '@/components/InquiryForm';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-ivory text-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-rule pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact */}
          <div>
            <Link href="/" className="inline-block font-serif text-2xl font-bold tracking-editorial text-ink">
              {SITE.name}
            </Link>
            <p className="mt-2 text-[11px] font-semibold tracking-micro uppercase text-forest">
              {SITE.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.description}
            </p>
            <div className="mt-5 space-y-1 text-xs text-charcoal">
              <p>
                <span className="font-semibold text-ink">Editorial &amp; Enterprise Desk:</span>{' '}
                hello@easitex.online
              </p>
              <p className="text-muted">Bengaluru · Tiruppur · Brussels Bureau</p>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">Platform</p>
            <ul className="mt-3 space-y-1 text-sm text-charcoal">
              <li>
                <Link href="/" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/sustainability-score" className="inline-flex min-h-[40px] items-center font-semibold text-forest hover:underline">
                  Sustainability Scorer
                </Link>
              </li>
              <li>
                <Link href="/compliance-saas" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Compliance SaaS
                </Link>
              </li>
              <li>
                <Link href="/climate-tech" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Climate-Tech
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Intelligence & Syndication */}
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-ink">
              Intelligence
            </p>
            <ul className="mt-3 space-y-1 text-sm text-charcoal">
              <li>
                <Link href="/knowledge-hub" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link href="/blueprints" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Blueprints
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="inline-flex min-h-[40px] items-center font-semibold text-forest hover:underline">
                  Outbound Partner Feed (/rss.xml)
                </a>
              </li>
              <li>
                <a href="/rss-wire.xml" className="inline-flex min-h-[40px] items-center font-semibold text-forest hover:underline">
                  Inbound Live Wire (/rss-wire.xml)
                </a>
              </li>
              <li>
                <Link href="/rss-feeds" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Partner RSS Integration Guide
                </Link>
              </li>
              <li>
                <Link href="/admin" className="inline-flex min-h-[40px] items-center hover:text-forest">
                  Editorial Desk (/admin)
                </Link>
              </li>
            </ul>
          </div>

          {/* Separate Email Briefing Subscription */}
          <div className="border border-rule bg-paper p-5 sm:p-6">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Email Briefing Subscription
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              Receive weekly EU ESPR &amp; Indian textile intelligence dispatches.
            </p>
            <div className="mt-4">
              <InquiryForm kind="newsletter" />
            </div>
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
