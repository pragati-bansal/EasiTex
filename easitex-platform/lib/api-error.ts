import { NextResponse } from 'next/server';

const INTERNAL_PATTERNS = [
  /postgres/i,
  /supabase/i,
  /schema/i,
  /relation\s+"[^"]+"/i,
  /column\s+"[^"]+"/i,
  /constraint\s+"[^"]+"/i,
  /at\s+\S+\s+\([^)]+:\d+:\d+\)/,
  /[A-Z]:\\[^\s]+/,
  /\/(?:var|home|Users|app|usr|etc)\/[^\s]+/,
  /ECONNREFUSED|ENOTFOUND|ETIMEDOUT|getaddrinfo/i,
];

export function safeErrorMessage(err: unknown, fallback: string): string {
  const raw =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null && 'message' in err && typeof (err as { message?: unknown }).message === 'string'
        ? (err as { message: string }).message
        : '';

  if (err) {
    console.error(`[API Error] ${fallback}:`, raw || err);
  }

  if (process.env.NODE_ENV === 'production') {
    return fallback;
  }

  if (!raw || raw.length > 180 || INTERNAL_PATTERNS.some((re) => re.test(raw))) {
    return fallback;
  }

  return raw.split('\n')[0]?.trim() || fallback;
}

export function jsonError(
  message: string,
  status = 400,
  headers?: Record<string, string>,
): NextResponse {
  return NextResponse.json({ ok: false, error: message }, { status, headers });
}
