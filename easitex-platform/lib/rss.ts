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

export function buildRss(articles: Article[]): string {
  const items = articles
    .map((a) => {
      const link = `${SITE.url}/article/${encodeURIComponent(a.slug)}`;
      const date = new Date(a.published_at ?? a.created_at).toUTCString();
      const attribution = a.source_attribution
        ? `${a.author_name} (${a.source_attribution})`
        : a.author_name;

      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${date}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(a.summary)}</description>
      <dc:creator>${escapeXml(attribution)}</dc:creator>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`${SITE.name} — Editorial Feed`)}</title>
    <link>${escapeXml(SITE.url)}/knowledge-hub</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(SITE.url)}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

export function buildWireRss(externalItems: ExternalNewsItem[]): string {
  const items = externalItems
    .map((item) => {
      const date = new Date(item.published_at).toUTCString();
      const summary = `${item.category} dispatch curated by EasiTex from ${item.source_name}.`;

      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.source_url)}</link>
      <guid isPermaLink="true">${escapeXml(item.source_url)}</guid>
      <pubDate>${date}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <source url="${escapeXml(item.source_url)}">${escapeXml(item.source_name)}</source>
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
