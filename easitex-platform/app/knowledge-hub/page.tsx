import type { Metadata } from 'next';
import Link from 'next/link';
import ArchiveExplorer from '@/components/ArchiveExplorer';
import ExternalNewsWire from '@/components/ExternalNewsWire';
import { getExternalNews, getPublishedArticles } from '@/lib/articles';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Knowledge Hub',
  description:
    'Searchable industry research library covering EU textile regulations, Indian mill decarbonization, certifications, circular material science, and the global textile wire.',
};

export default async function KnowledgeHubPage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const [articles, wireItems] = await Promise.all([
    getPublishedArticles(),
    getExternalNews(9),
  ]);
  const initialQuery = typeof searchParams?.q === 'string' ? searchParams.q : '';

  return (
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              EasiTex Knowledge Hub
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Textile Sustainability Research &amp; Briefings
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal">
              Search verified dispatches across EU ESPR regulations, wet-processing decarbonization, certification matrices, and fibre traceability technology.
            </p>
          </div>
          <Link
            href="/sustainability-score"
            className="text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
          >
            Sustainability Scorer →
          </Link>
        </div>
      </section>

      <section className="border-b border-ink/15 bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <ArchiveExplorer articles={articles} initialQuery={initialQuery} />
        </div>
      </section>

      {/* Curated Global Textile Industry Wire */}
      <section id="textile-wire" className="bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <ExternalNewsWire items={wireItems} showWireLink={false} />
        </div>
      </section>
    </div>
  );
}
