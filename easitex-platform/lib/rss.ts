import { decodeHtmlEntities } from './sanitize';
import { SITE } from './site';
import type { Article, ExternalNewsItem } from './types';

/** Escapes XML special characters and strips characters illegal in XML 1.0. */
export function escapeXml(s: string): string {
  return s
    .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildRss(
  articles: Article[],
  selfPath: '/rss.xml' | '/api/rss/outbound' = '/rss.xml',
): string {
  const items = articles
    .map((a) => {
      const link = `${SITE.url}/knowledge-hub/${encodeURIComponent(a.slug)}`;
      const date = new Date(a.published_at ?? a.created_at).toUTCString();
      const attribution = a.source_attribution
        ? `${a.author_name} (${a.source_attribution})`
        : a.author_name;

      return `    <item>
      <title>${escapeXml(decodeHtmlEntities(a.title))}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${date}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(decodeHtmlEntities(a.summary))}</description>
      <dc:creator>${escapeXml(attribution)}</dc:creator>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`${SITE.name} — Owner Editorial Feed`)}</title>
    <link>${escapeXml(SITE.url)}/knowledge-hub</link>
    <description>${escapeXml('Original sustainability insights, compliance briefs, and updates published directly by the EasiTex editorial desk.')}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE.url}${selfPath}`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

export function buildWireRss(externalItems: ExternalNewsItem[]): string {
  const items = externalItems
    .map((item) => {
      const date = new Date(item.published_at).toUTCString();
      const cleanTitle = decodeHtmlEntities(item.title);
      const cleanSource = decodeHtmlEntities(item.source_name);
      const summary = `${item.category} dispatch curated by EasiTex from ${cleanSource}.`;

      return `    <item>
      <title>${escapeXml(cleanTitle)}</title>
      <link>${escapeXml(item.source_url)}</link>
      <guid isPermaLink="true">${escapeXml(item.source_url)}</guid>
      <pubDate>${date}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <source url="${escapeXml(item.source_url)}">${escapeXml(cleanSource)}</source>
      <description>${escapeXml(summary)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE.name} — Global Textile Wire`)}</title>
    <link>${escapeXml(SITE.url)}/knowledge-hub#textile-wire</link>
    <description>${escapeXml('Curated global and Indian sustainable textile industry news wire aggregated by EasiTex.')}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(SITE.url)}/rss-wire.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

/**
 * Standard Outbound RSS 2.0 Syndication Feed combining EasiTex's own editorial
 * sustainability insights & compliance briefs alongside curated aggregated wire items.
 */
export function buildOutboundRss(
  articles: Article[],
  externalItems: ExternalNewsItem[],
  selfPath: '/rss.xml' | '/api/rss/outbound' = '/rss.xml',
): string {
  type UnifiedItem = {
    ts: number;
    xml: string;
  };

  const unified: UnifiedItem[] = [];

  for (const a of articles) {
    const link = `${SITE.url}/knowledge-hub/${encodeURIComponent(a.slug)}`;
    const iso = a.published_at ?? a.created_at;
    const ts = new Date(iso).getTime();
    const date = Number.isNaN(ts) ? new Date().toUTCString() : new Date(ts).toUTCString();
    const attribution = a.source_attribution
      ? `${a.author_name} (${a.source_attribution})`
      : a.author_name;

    unified.push({
      ts: Number.isNaN(ts) ? 0 : ts,
      xml: `    <item>
      <title>${escapeXml(decodeHtmlEntities(a.title))}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${date}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(decodeHtmlEntities(a.summary))}</description>
      <dc:creator>${escapeXml(attribution)}</dc:creator>
    </item>`,
    });
  }

  for (const item of externalItems) {
    const ts = new Date(item.published_at).getTime();
    const date = Number.isNaN(ts) ? new Date().toUTCString() : new Date(ts).toUTCString();
    const cleanTitle = decodeHtmlEntities(item.title);
    const cleanSource = decodeHtmlEntities(item.source_name);
    const summary = `${item.category} dispatch curated by EasiTex from ${cleanSource}.`;

    unified.push({
      ts: Number.isNaN(ts) ? 0 : ts,
      xml: `    <item>
      <title>${escapeXml(cleanTitle)}</title>
      <link>${escapeXml(item.source_url)}</link>
      <guid isPermaLink="true">${escapeXml(item.source_url)}</guid>
      <pubDate>${date}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <source url="${escapeXml(item.source_url)}">${escapeXml(cleanSource)}</source>
      <description>${escapeXml(summary)}</description>
    </item>`,
    });
  }

  unified.sort((a, b) => b.ts - a.ts);

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`${SITE.name} — Textile Sustainability & Compliance Syndication Feed`)}</title>
    <link>${escapeXml(SITE.url)}/knowledge-hub</link>
    <description>${escapeXml('Official outbound RSS 2.0 syndication feed from EasiTex featuring curated EU ESPR compliance briefs, sustainability insights, and real-time textile industry dispatches.')}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE.url}${selfPath}`)}" rel="self" type="application/rss+xml" />
${unified.map((u) => u.xml).join('\n')}
  </channel>
</rss>
`;
}
