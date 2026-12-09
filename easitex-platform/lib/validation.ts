const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface InquiryInput {
  kind: string;
  email?: string;
}

export function validateInquiry(i: InquiryInput): Record<string, string> {
  const e: Record<string, string> = {};
  const email = (i.email ?? '').trim();
  if (!EMAIL.test(email) || email.length > 254) {
    e.email = 'Enter a valid email address, such as name@company.com.';
  }
  return e;
}

export function validateArticle(a: {
  title: string;
  slug: string;
  summary: string;
  content: string;
  author_name: string;
  read_time_minutes: number;
  cover_image_url: string;
}) {
  const e: Record<string, string> = {};
  if (a.title.trim().length < 5 || a.title.trim().length > 220) {
    e.title = 'Headline must be between 5 and 220 characters.';
  }
  if (!SLUG.test(a.slug) || a.slug.length > 120) {
    e.slug = 'Use lowercase letters, numbers, and single hyphens only (max 120 chars).';
  }
  if (a.summary.trim().length < 10 || a.summary.trim().length > 500) {
    e.summary = 'Editorial summary must be 10 to 500 characters.';
  }
  if (!a.content.trim()) {
    e.content = 'Add the article body.';
  }
  if (!a.author_name.trim()) {
    e.author_name = 'Enter an author or desk name.';
  }
  if (!Number.isInteger(a.read_time_minutes) || a.read_time_minutes < 1 || a.read_time_minutes > 120) {
    e.read_time_minutes = 'Read time must be 1 to 120 minutes.';
  }
  const cover = a.cover_image_url.trim();
  if (cover && !/^https:\/\//i.test(cover) && !cover.startsWith('/images/')) {
    e.cover_image_url = 'Cover image must be an https:// URL or a /images/ path.';
  }
  return e;
}

export function validateRssFeed(f: {
  label: string;
  default_source_name: string;
  url: string;
}): Record<string, string> {
  const e: Record<string, string> = {};
  const label = f.label.trim();
  const source = f.default_source_name.trim();
  const rawUrl = f.url.trim();

  if (label.length < 2 || label.length > 120) {
    e.label = 'Feed label must be 2 to 120 characters.';
  }
  if (source.length < 2 || source.length > 100) {
    e.default_source_name = 'Source attribution name must be 2 to 100 characters.';
  }
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      e.url = 'Feed URL must start with https:// or http://.';
    }
  } catch {
    e.url = 'Enter a valid RSS or Atom feed URL.';
  }
  return e;
}
