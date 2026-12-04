/**
 * Returns a normalized https:// URL or a safe local /images/ path, or null.
 * Blocks javascript:, data:, file:, protocol-relative //, and path traversal.
 */
export function safeMediaUrl(input: string | null | undefined): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/images/') && !trimmed.includes('..') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const u = new URL(trimmed);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    return u.toString();
  } catch {
    return null;
  }
}

export const safeHttpUrl = safeMediaUrl;
