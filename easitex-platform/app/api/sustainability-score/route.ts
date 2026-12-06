import { NextRequest, NextResponse } from 'next/server';
import { sanitizeText } from '@/lib/sanitize';
import { getServerClient } from '@/lib/supabase';
import {
  calculateSustainabilityScore,
  type SustainabilityInput,
  type TraceabilityTier,
  type TransportMode,
  type ZldStatus,
} from '@/lib/sustainability-score';

function parseNum(v: unknown, fallback: number, min: number, max: number): number {
  const n = typeof v === 'number' ? v : Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    const skuName = sanitizeText(String(body.skuName ?? ''), 120) || 'Unnamed Textile Lot';
    const millName = sanitizeText(String(body.millName ?? ''), 120) || 'Partner Export Mill';

    const rawTransport = String(body.transportMode ?? 'sea_rail');
    const transportMode: TransportMode =
      rawTransport === 'air' || rawTransport === 'regional_road' ? rawTransport : 'sea_rail';

    const rawZld = String(body.zldStatus ?? 'partial_etp');
    const zldStatus: ZldStatus =
      rawZld === 'full_zld' || rawZld === 'standard' ? rawZld : 'partial_etp';

    const rawTier = Number(body.traceabilityTier ?? 2);
    const traceabilityTier: TraceabilityTier =
      rawTier === 1 || rawTier === 3 || rawTier === 4 ? rawTier : 2;

    const certsObj = (body.certs && typeof body.certs === 'object' ? body.certs : {}) as Record<
      string,
      unknown
    >;

    const input: SustainabilityInput = {
      skuName,
      millName,
      organicPct: parseNum(body.organicPct, 0, 0, 100),
      recycledPct: parseNum(body.recycledPct, 0, 0, 100),
      virginPct: parseNum(body.virginPct, 100, 0, 100),
      renewablePct: parseNum(body.renewablePct, 0, 0, 100),
      carbonIntensity: parseNum(body.carbonIntensity, 6.5, 0.5, 30),
      transportMode,
      waterLiters: parseNum(body.waterLiters, 75, 5, 250),
      zldStatus,
      certs: {
        zdhcLevel3: Boolean(certsObj.zdhcLevel3),
        oekotex100: Boolean(certsObj.oekotex100),
        euReachPfasFree: Boolean(certsObj.euReachPfasFree),
        gotsBluesign: Boolean(certsObj.gotsBluesign),
      },
      traceabilityTier,
      socialAudit: Boolean(body.socialAudit),
    };

    const result = calculateSustainabilityScore(input);
    const assessedAt = new Date().toISOString();
    const verificationId = `ETX-DPP-${assessedAt.slice(0, 10).replace(/-/g, '')}-${Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase()}`;

    let savedToDatabase = false;
    try {
      const sb = getServerClient();
      if (sb) {
        const { error } = await sb.from('sustainability_assessments').insert({
          verification_id: verificationId,
          sku_name: input.skuName,
          mill_name: input.millName,
          total_score: result.totalScore,
          grade: result.grade,
          verdict: result.verdict,
          payload: input,
        });
        if (!error) {
          savedToDatabase = true;
        }
      }
    } catch {
      // Graceful fallback when Supabase table is not yet initialized
    }

    return NextResponse.json({
      ok: true,
      verificationId,
      assessedAt,
      savedToDatabase,
      input,
      result,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid assessment payload. Please verify your numeric inputs.' },
      { status: 400 },
    );
  }
}
