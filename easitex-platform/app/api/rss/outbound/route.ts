import { createOutboundRssResponse, createRssOptionsResponse } from '@/lib/rss-handlers';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const OPTIONS = createRssOptionsResponse;

export async function GET(req: Request) {
  return createOutboundRssResponse('/api/rss/outbound', req);
}
