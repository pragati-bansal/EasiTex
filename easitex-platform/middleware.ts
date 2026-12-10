import { NextRequest, NextResponse } from 'next/server';
import { createCorsPreflightResponse, getCorsHeaders, isOriginAllowed } from '@/lib/cors';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isAuthOrAdminApi = pathname.startsWith('/api/auth/') || pathname.startsWith('/api/admin/');
  const isApi = pathname.startsWith('/api/');

  if (req.method === 'OPTIONS' && isApi) {
    return createCorsPreflightResponse(
      req,
      isAuthOrAdminApi ? 'GET, POST, PATCH, DELETE, OPTIONS' : 'GET, POST, OPTIONS',
      isAuthOrAdminApi,
    );
  }

  // CSRF / Cross-origin guard on mutating requests when an Origin header is supplied.
  if (isApi && MUTATING_METHODS.has(req.method)) {
    const origin = req.headers.get('origin');
    if (origin && !isOriginAllowed(origin)) {
      return NextResponse.json(
        { ok: false, error: 'Cross-origin request blocked.' },
        { status: 403, headers: { Vary: 'Origin' } },
      );
    }
  }

  const res = NextResponse.next();
  if (isApi) {
    const cors = getCorsHeaders(
      req,
      isAuthOrAdminApi ? 'GET, POST, PATCH, DELETE, OPTIONS' : 'GET, POST, OPTIONS',
      isAuthOrAdminApi,
    );
    for (const [k, v] of Object.entries(cors)) {
      res.headers.set(k, v);
    }
  }
  return res;
}

export const config = {
  matcher: ['/api/:path*', '/rss.xml', '/rss-wire.xml'],
};
