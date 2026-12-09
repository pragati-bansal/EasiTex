import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

export function readSupabaseEnv() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  let url: string | null = null;
  if (rawUrl && !rawUrl.includes('YOUR-PROJECT')) {
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        url = parsed.origin;
      }
    } catch {
      url = null;
    }
  }
  return {
    url,
    anonKey: anonKey && !anonKey.includes('YOUR-ANON-KEY') ? anonKey : null,
    serviceKey: serviceKey || null,
  };
}

export type AdminAuthResult =
  | { ok: true; userClient: SupabaseClient; userId: string }
  | { ok: false; response: NextResponse };

/** Verifies Bearer JWT from Supabase Auth and confirms membership in `public.admins`. */
export async function requireAdminRequest(req: NextRequest): Promise<AdminAuthResult> {
  const { url, anonKey } = readSupabaseEnv();
  if (!url || !anonKey) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Supabase environment variables are not configured.' },
        { status: 400 },
      ),
    };
  }

  const authHeader = req.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Missing admin session token.' },
        { status: 401 },
      ),
    };
  }
  const token = authHeader.slice(7).trim();

  const userClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const {
    data: { user },
    error: authError,
  } = await userClient.auth.getUser(token);

  if (authError || !user) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Invalid or expired session.' },
        { status: 401 },
      ),
    };
  }

  const { data: adminRow } = await userClient
    .from('admins')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!adminRow) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: 'Admin role required.' }, { status: 403 }),
    };
  }

  return { ok: true, userClient, userId: user.id };
}

/** Rejects loopback, link-local, private IP literals, and non-HTTP(S) URLs to prevent SSRF. */
export function isSafeExternalFeedUrl(raw: string): boolean {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
    if (u.username || u.password) return false;

    const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host === '::1' ||
      host === '0.0.0.0'
    ) {
      return false;
    }

    const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ipv4) {
      const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
      if (
        a === 10 ||
        a === 127 ||
        a === 0 ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) ||
        (a === 100 && b >= 64 && b <= 127)
      ) {
        return false;
      }
    }

    if (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80')) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
