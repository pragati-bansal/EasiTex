import { NextRequest, NextResponse } from 'next/server';
import { isSafeExternalFeedUrl, requireAdminRequest } from '@/lib/admin-auth';
import { fetchSingleFeed } from '@/lib/rss-aggregator';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  try {
    const body = (await req.json()) as {
      url?: string;
      label?: string;
      default_source_name?: string;
      is_google_news?: boolean;
      skip_keyword_filter?: boolean;
    };

    const url = typeof body.url === 'string' ? body.url.trim() : '';
    if (!url || !isSafeExternalFeedUrl(url)) {
      return NextResponse.json(
        { ok: false, error: 'Enter a valid public https:// or http:// RSS feed URL.' },
        { status: 400 },
      );
    }

    const items = await fetchSingleFeed({
      label: (body.label ?? 'Test Feed').trim() || 'Test Feed',
      defaultSourceName: (body.default_source_name ?? 'External Source').trim() || 'External Source',
      url,
      isGoogleNews: Boolean(body.is_google_news),
      skipKeywordFilter: Boolean(body.skip_keyword_filter),
    });

    return NextResponse.json({
      ok: true,
      count: items.length,
      preview: items.slice(0, 5).map((item) => ({
        title: item.title,
        source_name: item.source_name,
        category: item.category,
        published_at: item.published_at,
        source_url: item.source_url,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Feed test failed.' },
      { status: 422 },
    );
  }
}
