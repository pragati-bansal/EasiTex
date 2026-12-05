import type { Metadata } from 'next';
import BlueprintsLibrary from '@/components/BlueprintsLibrary';
import { getPublishedBlueprints } from '@/lib/articles';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blueprints & Checklists',
  description:
    'Downloadable textile sustainability blueprints, EU DPP field templates, ZDHC chemical checklists, and LCA starter guides.',
};

export default async function BlueprintsPage() {
  const blueprints = await getPublishedBlueprints();

  return (
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <header className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Practical Compliance Playbooks
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              Sustainability Blueprints &amp; Audit Checklists
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal">
              Field-tested implementation workbooks for Indian spinning, dyeing, and apparel export teams preparing for EU ESPR, ZDHC MRSL, GOTS 7.0, and primary LCA disclosures.
            </p>
          </header>
        </div>
      </section>

      <section className="bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <BlueprintsLibrary blueprints={blueprints} />
        </div>
      </section>
    </div>
  );
}
