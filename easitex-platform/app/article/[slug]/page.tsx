import { permanentRedirect } from 'next/navigation';

export default function LegacyArticleRedirect({ params }: { params: { slug: string } }) {
  permanentRedirect(`/knowledge-hub/${encodeURIComponent(params.slug)}`);
}
