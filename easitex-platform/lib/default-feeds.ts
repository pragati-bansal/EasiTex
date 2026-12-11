import type { FeedTarget } from './types';

export interface FeedSource {
  id?: string;
  label: string;
  defaultSourceName: string;
  url: string;
  feedTarget?: FeedTarget;
  isGoogleNews?: boolean;
  skipKeywordFilter?: boolean;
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
    url: 'https://indiantextilejournal.com/feed/',
  },
  {
    label: 'Textile South Asia',
    defaultSourceName: 'Textile South Asia',
    url: 'https://textilesouthasia.com/feed/',
  },
  {
    label: 'Apparel Views',
    defaultSourceName: 'Apparel Views',
    url: 'https://www.apparelviews.com/feed/',
  },
];
