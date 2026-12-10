import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest, setAdminAuthCookies } from '@/lib/admin-auth';
import { jsonError, safeErrorMessage } from '@/lib/api-error';
import { getCorsHeaders } from '@/lib/cors';
import { checkRateLimit, getClientIp, tooManyRequestsResponse } from '@/lib/rate-limit';
import { uuidSchema } from '@/lib/schemas';

export const dynamic = 'force-dynamic';

export async function DELETE(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'DELETE, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`admin-subs:${ip}`, { limit: 30, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  const idParam = req.nextUrl.searchParams.get('id') ?? '';
  const parsedId = uuidSchema.safeParse(idParam);
  if (!parsedId.success) {
    return jsonError('Invalid subscriber ID.', 400, corsHeaders);
  }

  try {
    const { error } = await auth.userClient.from('subscribers').delete().eq('id', parsedId.data);
    if (error) {
      return jsonError(safeErrorMessage(error, 'Could not remove subscriber.'), 500, corsHeaders);
    }

    const res = NextResponse.json({ ok: true }, { headers: corsHeaders });
    if (auth.refreshedSession) setAdminAuthCookies(res, auth.refreshedSession);
    return res;
  } catch (err) {
    return jsonError(safeErrorMessage(err, 'Could not remove subscriber.'), 500, corsHeaders);
  }
}
