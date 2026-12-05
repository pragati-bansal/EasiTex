import { XMLParser } from 'fast-xml-parser';
import { safeHttpUrl } from './safe-url';
import { sanitizeText } from './sanitize';
import type { WireCategory } from './types';

export interface FeedSource {
  label: string;
  defaultSourceName: string;
  url: string;
  isGoogleNews?: boolean;
}

export const TEXTILE_FEEDS: FeedSource[] = [
  {
    label: 'Google News — Global Textile Compliance & DPP',
    defaultSourceName: 'Google News Textile Compliance',
    url: 'https://news.google.com/rss/search?q=("textile"+OR+"apparel"+OR+"garment")+("Digital+Product+Passport"+OR+"ESPR"+OR+"ZDHC"+OR+"compliance"+OR+"traceability")+when:3d&hl=en-US&gl=US&ceid=US:en',
    isGoogleNews: true,
  },
  {
    label: 'Google News — Sustainable Materials & Circularity',
    defaultSourceName: 'Google News Sustainable Materials',
    url: 'https://news.google.com/rss/search?q=("sustainable+textile"+OR+"organic+cotton"+OR+"recycled+polyester"+OR+"textile+decarbonization"+OR+"GOTS"+OR+("GRS"+AND+"textile"))+when:3d&hl=en-US&gl=US&ceid=US:en',
    isGoogleNews: true,
  },
  {
    label: 'Google News — India Textile & Apparel Exports',
    defaultSourceName: 'Google News India Textiles',
    url: 'https://news.google.com/rss/search?q=("Indian+textile"+OR+"apparel+exports"+OR+"Tiruppur"+OR+"Surat+textile")+("sustainability"+OR+"EU"+OR+"compliance"+OR+"mills")+when:3d&hl=en-IN&gl=IN&ceid=IN:en',
    isGoogleNews: true,
  },
  {
    label: 'The Indian Textile Journal',
    defaultSourceName: 'The Indian Textile Journal',
    url: 'https://indiantextilejournal.com/feed',
  },
  {
    label: 'Textile South Asia',
    defaultSourceName: 'Textile South Asia',
    url: 'https://textilesouthasia.com/feed',
  },
  {
    label: 'Apparel Views',
    defaultSourceName: 'Apparel Views',
    url: 'https://apparelviews.com/feed',
  },
];

const EXPLICIT_TEXTILE_PATTERNS: RegExp[] = [
  /\btextiles?\b/i,
  /\bapparel\b/i,
  /\bgarments?\b/i,
  /\bfabrics?\b/i,
  /\bcotton\b/i,
  /\byarns?\b/i,
  /\bmills?\b/i,
  /\bweaving\b/i,
  /\bspinning\b/i,
  /\bdyeing\b/i,
  /\blooms?\b/i,
  /\bknitwear\b/i,
  /\bhandlooms?\b/i,
  /\bfibres?\b/i,
  /\bfibers?\b/i,
  /\bfashion supply chain\b/i,
  /\boeko-tex\b/i,
  /\bzdhc\b/i,
  /\bgots\b/i,
];

const NOISE_BLOCKLIST = [
  'red carpet',
  'celebrity',
  'kardashian',
  'horoscope',
  'zodiac',
  'bikini',
  'promo code',
  'coupon',
  'black friday deal',
  'cyber monday',
  'skincare',
  'makeup',
  'movie review',
  'memecoin',
  'cryptocurrency',
  'paper mill',
  'steel mill',
  'saw mill',
  'sawmill',
  'flour mill',
  'wind mill',
  'windmill',
];

export interface AggregatedExternalNews {
  title: string;
  source_name: string;
  source_url: string;
  category: WireCategory;
  image_url?: string;
  published_at: string;
  is_approved: boolean;
}

export interface AggregationReport {
  feedsAttempted: number;
  feedsSucceeded: number;
  feedsFailed: { label: string; reason: string }[];
  rawCount: number;
  filteredCount: number;
  items: AggregatedExternalNews[];
}

function canonicalizeUrl(raw: string): string | null {
  const safe = safeHttpUrl(raw);
  if (!safe) return null;
  try {
    const u = new URL(safe);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid']) {
      u.searchParams.delete(key);
    }
    return u.toString();
  } catch {
    return safe;
  }
}

function normalizeTitleKey(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function splitGoogleNewsTitle(rawTitle: string, xmlSourceName: string | null): { title: string; source: string } {
  const clean = sanitizeText(rawTitle, 290);
  if (xmlSourceName) {
    const suffix = ` - ${xmlSourceName}`;
    if (clean.endsWith(suffix) && clean.length > suffix.length + 10) {
      return { title: clean.slice(0, -suffix.length).trim(), source: xmlSourceName };
    }
  }
  const idx = clean.lastIndexOf(' - ');
  if (idx > 16 && clean.length - idx <= 58) {
    const candidateSource = clean.slice(idx + 3).trim();
    const candidateTitle = clean.slice(0, idx).trim();
    if (candidateSource.length >= 2 && candidateTitle.length >= 12) {
      return { title: candidateTitle, source: xmlSourceName || candidateSource };
    }
  }
  return { title: clean, source: xmlSourceName || 'Textile Trade Wire' };
}

export function classifyTextileHeadline(text: string): WireCategory {
  const lower = text.toLowerCase();
  if (
    /(espr|digital product passport|\bdpp\b|csddd|cbam|regulation|regulatory|directive|customs|policy|reach|legislation|compliance)/.test(
      lower,
    )
  ) {
    return 'Regulations';
  }
  if (/(zdhc|gots|\bgrs\b|oeko-tex|mrsl|\brsl\b|certification|certified|audit|standard 100)/.test(lower)) {
    return 'Certifications';
  }
  if (
    /(sustainab|decarboni|solar|zld|zero liquid|recycl|circular|carbon|emission|scope [123]|water|organic cotton|lca)/.test(
      lower,
    )
  ) {
    return 'Sustainability';
  }
  return 'Textile Industry';
}

export function isTextileRelevant(title: string, snippet = ''): boolean {
  const combined = `${title} ${snippet}`.toLowerCase();
  if (NOISE_BLOCKLIST.some((noise) => combined.includes(noise))) {
    return false;
  }
  return EXPLICIT_TEXTILE_PATTERNS.some((pattern) => pattern.test(combined));
}

function extractText(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (typeof rec['#text'] === 'string') return rec['#text'];
  }
  return '';
}

function extractLink(item: Record<string, unknown>): string {
  const raw = item.link;
  if (typeof raw === 'string') return raw;
  if (Array.isArray(raw)) {
    for (const entry of raw) {
      if (entry && typeof entry === 'object' && typeof (entry as Record<string, unknown>)['@_href'] === 'string') {
        return String((entry as Record<string, unknown>)['@_href']);
      }
    }
  }
  if (raw && typeof raw === 'object') {
    const rec = raw as Record<string, unknown>;
    if (typeof rec['@_href'] === 'string') return rec['@_href'];
    if (typeof rec['#text'] === 'string') return rec['#text'];
  }
  return '';
}

function extractMediaImage(item: Record<string, unknown>): string | undefined {
  const candidates: unknown[] = [item.enclosure, item['media:content'], item['media:thumbnail']];
  for (const cand of candidates) {
    const entries = Array.isArray(cand) ? cand : [cand];
    for (const entry of entries) {
      if (entry && typeof entry === 'object') {
        const rec = entry as Record<string, unknown>;
        const rawUrl =
          typeof rec['@_url'] === 'string'
            ? rec['@_url']
            : typeof rec.url === 'string'
              ? rec.url
              : null;
        const type = typeof rec['@_type'] === 'string' ? rec['@_type'] : '';
        if (rawUrl && (!type || type.startsWith('image/'))) {
          const safe = safeHttpUrl(rawUrl);
          if (safe) return safe;
        }
      }
    }
  }
  return undefined;
}

async function fetchSingleFeed(feed: FeedSource): Promise<AggregatedExternalNews[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      cache: 'no-store',
      headers: {
        'User-Agent': 'EasiTex-Intelligence-Bot/1.0 (+https://www.easitex.online)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const xml = await res.text();
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '@_',
      trimValues: true,
    });
    const parsed = parser.parse(xml) as Record<string, unknown>;

    const rssChannel = (parsed.rss as Record<string, unknown> | undefined)?.channel as
      | Record<string, unknown>
      | undefined;
    const atomFeed = parsed.feed as Record<string, unknown> | undefined;

    const rawItems = rssChannel?.item ?? atomFeed?.entry ?? [];
    const list = (Array.isArray(rawItems) ? rawItems : [rawItems]).filter(
      (x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'),
    );

    const out: AggregatedExternalNews[] = [];
    for (const item of list) {
      const rawTitle = extractText(item.title);
      const rawUrl = extractLink(item);
      const url = canonicalizeUrl(rawUrl);
      if (!rawTitle || !url) continue;

      const xmlSource = sanitizeText(extractText(item.source), 80) || null;
      const { title, source } = feed.isGoogleNews
        ? splitGoogleNewsTitle(rawTitle, xmlSource)
        : { title: sanitizeText(rawTitle, 280), source: xmlSource || feed.defaultSourceName };

      if (title.length < 10) continue;

      const snippet = sanitizeText(
        extractText(item.description) || extractText(item.summary),
        320,
      );
      if (!isTextileRelevant(title, snippet)) continue;

      const rawDate = extractText(item.pubDate) || extractText(item.published) || extractText(item.updated);
      const parsedDate = rawDate ? new Date(rawDate) : new Date();
      const published_at = Number.isNaN(parsedDate.getTime())
        ? new Date().toISOString()
        : parsedDate.toISOString();

      const category = classifyTextileHeadline(`${title} ${snippet}`);
      const image_url = extractMediaImage(item);

      out.push({
        title,
        source_name: source,
        source_url: url,
        category,
        ...(image_url ? { image_url } : {}),
        published_at,
        is_approved: true,
      });
    }
    return out;
  } finally {
    clearTimeout(timer);
  }
}

export async function aggregateTextileNews(): Promise<AggregationReport> {
  const settled = await Promise.allSettled(TEXTILE_FEEDS.map((f) => fetchSingleFeed(f)));

  let feedsSucceeded = 0;
  const feedsFailed: { label: string; reason: string }[] = [];
  const allItems: AggregatedExternalNews[] = [];

  settled.forEach((result, idx) => {
    const feed = TEXTILE_FEEDS[idx];
    if (result.status === 'fulfilled') {
      feedsSucceeded += 1;
      allItems.push(...result.value);
    } else {
      feedsFailed.push({
        label: feed.label,
        reason: result.reason instanceof Error ? result.reason.message : 'Feed fetch failed',
      });
    }
  });

  // Sort newest first and deduplicate by canonical URL + normalized title
  allItems.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());

  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const deduped: AggregatedExternalNews[] = [];

  for (const item of allItems) {
    const titleKey = normalizeTitleKey(item.title);
    if (seenUrls.has(item.source_url) || seenTitles.has(titleKey)) continue;
    seenUrls.add(item.source_url);
    seenTitles.add(titleKey);
    deduped.push(item);
  }

  return {
    feedsAttempted: TEXTILE_FEEDS.length,
    feedsSucceeded,
    feedsFailed,
    rawCount: allItems.length,
    filteredCount: deduped.length,
    items: deduped.slice(0, 60),
  };
}
