import type { Metadata } from 'next';
import Link from 'next/link';
import ArchiveExplorer from '@/components/ArchiveExplorer';
import { getPublishedArticles } from '@/lib/articles';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Knowledge Hub',
  description:
    'Searchable industry research library covering EU textile regulations, Indian mill decarbonization, certifications, and circular material science.',
};

export default async function KnowledgeHubPage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const articles = await getPublishedArticles();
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
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/rss.xml"
              className="inline-flex min-h-[44px] items-center border border-rule bg-paper px-4 py-2.5 text-xs font-semibold tracking-micro uppercase text-forest hover:border-forest"
            >
              RSS Feed (/rss.xml)
            </a>
            <Link
              href="/blueprints"
              className="inline-flex min-h-[44px] items-center border border-ink bg-paper px-4 py-2.5 text-xs font-semibold tracking-micro uppercase text-ink hover:bg-sagemist"
            >
              Compliance Blueprints →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <ArchiveExplorer articles={articles} initialQuery={initialQuery} />
        </div>
      </section>
    </div>
  );
}
