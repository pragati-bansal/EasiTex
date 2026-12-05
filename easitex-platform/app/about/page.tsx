import type { Metadata } from 'next';
import Link from 'next/link';
import InquiryForm from '@/components/InquiryForm';

export const metadata: Metadata = {
  title: 'About EasiTex',
  description:
    'Our mission to build the compliance intelligence, journalism, and verification layer for India’s sustainable textile transition.',
};

const CLUSTERS = [
  { name: 'Tiruppur & Coimbatore', focus: 'Knitwear exports, captive wind-solar wheeling & ZLD clusters' },
  { name: 'Surat & Ahmedabad', focus: 'Synthetic processing, boiler decarbonization & chemical conformance' },
  { name: 'Panipat & NCR', focus: 'Mechanical textile recycling, home textiles & EU/UK buyer audits' },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              About EasiTex
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Equipping India’s textile ecosystem to lead global sustainable sourcing
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
              Global apparel supply chains are undergoing their largest structural shift in thirty years. As the European Union, United Kingdom, and international brands enforce Digital Product Passports, strict chemical thresholds, and Scope 3 disclosures, compliance readiness decides who wins long-term contracts.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="flex h-full flex-col justify-between border border-rule bg-paper p-6 sm:p-9">
              <div>
                <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                  Why We Exist
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
                  Bridging policy, mill reality, and verification science
                </h2>
                <p className="mt-4 text-base leading-relaxed text-charcoal">
                  Too often, regulatory guidance written in Brussels fails to translate into practical shop-floor workflows for a wet-processing unit in Tiruppur or a spinning mill in Gujarat. EasiTex closes that gap by combining AI compliance software with independent, deeply reported industry intelligence.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/knowledge-hub"
                  className="inline-flex min-h-[44px] items-center justify-center bg-forest px-5 py-2.5 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink"
                >
                  Explore Knowledge Hub
                </Link>
                <Link
                  href="/compliance-saas"
                  className="inline-flex min-h-[44px] items-center justify-center border border-ink bg-paper px-5 py-2.5 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist"
                >
                  View Compliance SaaS
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                Regional Coverage &amp; Industry Focus
              </p>
              {CLUSTERS.map((c) => (
                <div key={c.name} className="border border-rule bg-paper p-5">
                  <h3 className="font-serif text-lg font-bold text-ink">{c.name}</h3>
                  <p className="mt-1 text-sm text-charcoal">{c.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Contact EasiTex
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-editorial text-ink">
              Speak with our editorial or compliance engineering team
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal">
              Whether you are an export mill preparing for EU ESPR audits, a global sourcing office evaluating supply-chain traceability, or an industry researcher contributing data, we would welcome a conversation.
            </p>
          </div>
          <div className="border border-rule bg-ivory p-5 sm:p-8">
            <InquiryForm kind="demo" />
          </div>
        </div>
      </section>
    </div>
  );
}
