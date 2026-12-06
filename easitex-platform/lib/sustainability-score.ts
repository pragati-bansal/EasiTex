export type TransportMode = 'sea_rail' | 'regional_road' | 'air';
export type ZldStatus = 'full_zld' | 'partial_etp' | 'standard';
export type TraceabilityTier = 1 | 2 | 3 | 4;

export interface ChemicalCerts {
  zdhcLevel3: boolean;
  oekotex100: boolean;
  euReachPfasFree: boolean;
  gotsBluesign: boolean;
}

export interface SustainabilityInput {
  skuName: string;
  millName: string;
  organicPct: number;
  recycledPct: number;
  virginPct: number;
  renewablePct: number;
  carbonIntensity: number;
  transportMode: TransportMode;
  waterLiters: number;
  zldStatus: ZldStatus;
  certs: ChemicalCerts;
  traceabilityTier: TraceabilityTier;
  socialAudit: boolean;
}

export interface PillarBreakdown {
  key: 'carbon' | 'water' | 'chemical' | 'fibre' | 'traceability';
  label: string;
  weightPct: number;
  score: number;
  max: number;
}

export interface Recommendation {
  title: string;
  detail: string;
  gainPts: number;
}

export interface SustainabilityResult {
  totalScore: number;
  grade: 'A' | 'B' | 'C' | 'D';
  verdict: string;
  pillars: PillarBreakdown[];
  recommendations: Recommendation[];
}

export const DEFAULT_SCORER_INPUT: SustainabilityInput = {
  skuName: '200 GSM Combed Cotton Single Jersey',
  millName: 'Tiruppur Export Knitwear Unit 02',
  organicPct: 45,
  recycledPct: 25,
  virginPct: 30,
  renewablePct: 55,
  carbonIntensity: 6.2,
  transportMode: 'sea_rail',
  waterLiters: 72,
  zldStatus: 'partial_etp',
  certs: {
    zdhcLevel3: true,
    oekotex100: true,
    euReachPfasFree: false,
    gotsBluesign: false,
  },
  traceabilityTier: 2,
  socialAudit: true,
};

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

/** Auto-normalizes the 3 fibre composition percentages so they always sum to exactly 100. */
export function normalizeFibreSplit(
  changed: 'organicPct' | 'recycledPct' | 'virginPct',
  rawValue: number,
  current: Pick<SustainabilityInput, 'organicPct' | 'recycledPct' | 'virginPct'>,
): Pick<SustainabilityInput, 'organicPct' | 'recycledPct' | 'virginPct'> {
  const target = Math.round(clamp(rawValue, 0, 100));
  const remainder = 100 - target;
  const others = (['organicPct', 'recycledPct', 'virginPct'] as const).filter((k) => k !== changed);
  const [firstKey, secondKey] = others;
  const sumOthers = current[firstKey] + current[secondKey];

  let firstVal: number;
  if (sumOthers <= 0) {
    firstVal = Math.round(remainder / 2);
  } else {
    firstVal = Math.round((current[firstKey] / sumOthers) * remainder);
  }
  const secondVal = remainder - firstVal;

  return {
    organicPct: changed === 'organicPct' ? target : firstKey === 'organicPct' ? firstVal : secondVal,
    recycledPct: changed === 'recycledPct' ? target : firstKey === 'recycledPct' ? firstVal : secondVal,
    virginPct: changed === 'virginPct' ? target : firstKey === 'virginPct' ? firstVal : secondVal,
  };
}

function computeRawPillars(input: SustainabilityInput) {
  const renewable = clamp(input.renewablePct, 0, 100);
  const intensity = clamp(input.carbonIntensity, 0.5, 30);
  const water = clamp(input.waterLiters, 5, 250);

  // 1. Carbon (25 pts)
  const renewablePts = (renewable / 100) * 10;
  const intensityRatio = 1 - clamp((intensity - 2.5) / (18 - 2.5), 0, 1);
  const intensityPts = intensityRatio * 11;
  const transportPts =
    input.transportMode === 'sea_rail' ? 4 : input.transportMode === 'regional_road' ? 2.5 : 0;
  const carbon = Math.round((renewablePts + intensityPts + transportPts) * 10) / 10;

  // 2. Water (25 pts)
  const waterRatio = 1 - clamp((water - 25) / (180 - 25), 0, 1);
  const waterUsagePts = waterRatio * 13;
  const zldPts = input.zldStatus === 'full_zld' ? 12 : input.zldStatus === 'partial_etp' ? 6 : 1;
  const waterScore = Math.round((waterUsagePts + zldPts) * 10) / 10;

  // 3. Chemical & Dye Compliance (25 pts)
  const chemical =
    (input.certs.zdhcLevel3 ? 7 : 0) +
    (input.certs.euReachPfasFree ? 7 : 0) +
    (input.certs.oekotex100 ? 6 : 0) +
    (input.certs.gotsBluesign ? 5 : 0);

  // 4. Fibre & Circularity (15 pts)
  const fibreSum = Math.max(1, input.organicPct + input.recycledPct + input.virginPct);
  const orgShare = (clamp(input.organicPct, 0, 100) / fibreSum) * 100;
  const recShare = (clamp(input.recycledPct, 0, 100) / fibreSum) * 100;
  const fibre = Math.round(clamp(orgShare * 0.15 + recShare * 0.14, 0, 15) * 10) / 10;

  // 5. Supply Chain Traceability (10 pts)
  const tierPts =
    input.traceabilityTier === 4
      ? 7.5
      : input.traceabilityTier === 3
        ? 6
        : input.traceabilityTier === 2
          ? 4
          : 2;
  const socialPts = input.socialAudit ? 2.5 : 0;
  const traceability = Math.round((tierPts + socialPts) * 10) / 10;

  const totalScore = Math.round(clamp(carbon + waterScore + chemical + fibre + traceability, 0, 100));

  return { carbon, water: waterScore, chemical, fibre, traceability, totalScore };
}

export function calculateSustainabilityScore(input: SustainabilityInput): SustainabilityResult {
  const base = computeRawPillars(input);

  const grade: SustainabilityResult['grade'] =
    base.totalScore >= 82 ? 'A' : base.totalScore >= 65 ? 'B' : base.totalScore >= 45 ? 'C' : 'D';

  const verdict =
    grade === 'A'
      ? 'A — EU DPP Compliant & Preferred'
      : grade === 'B'
        ? 'B — Compliant with Minor Gaps'
        : grade === 'C'
          ? 'C — Needs Remediation'
          : 'D — High Compliance Risk';

  const pillars: PillarBreakdown[] = [
    { key: 'carbon', label: 'Carbon Footprint', weightPct: 25, score: base.carbon, max: 25 },
    { key: 'water', label: 'Water Footprint & ZLD', weightPct: 25, score: base.water, max: 25 },
    { key: 'chemical', label: 'Chemical & Dye Safety', weightPct: 25, score: base.chemical, max: 25 },
    { key: 'fibre', label: 'Fibre & Circularity', weightPct: 15, score: base.fibre, max: 15 },
    {
      key: 'traceability',
      label: 'Supply Chain Traceability',
      weightPct: 10,
      score: base.traceability,
      max: 10,
    },
  ];

  const recommendations: Recommendation[] = [];

  const testScenario = (title: string, detail: string, patch: Partial<SustainabilityInput>) => {
    const next = computeRawPillars({ ...input, ...patch });
    const delta = next.totalScore - base.totalScore;
    if (delta > 0) {
      recommendations.push({ title, detail, gainPts: delta });
    }
  };

  if (input.zldStatus !== 'full_zld') {
    testScenario(
      'Upgrade to Full ZLD water recovery',
      'Switching wet-processing discharge to closed-loop Zero Liquid Discharge cuts freshwater draw and unlocks maximum water compliance points.',
      { zldStatus: 'full_zld' },
    );
  }

  if (!input.certs.euReachPfasFree) {
    testScenario(
      'Complete EU REACH / PFAS-Free lab verification',
      'Certifying finishes against total organic fluorine and REACH Annex XVII prevents European customs holds.',
      { certs: { ...input.certs, euReachPfasFree: true } },
    );
  }

  if (!input.certs.zdhcLevel3) {
    testScenario(
      'Enforce ZDHC MRSL Level 3 chemical inventory',
      'Upgrading dyehouse auxiliaries to ZDHC MRSL v3.1 Level 3 satisfies top European buyer Restricted Substance Lists.',
      { certs: { ...input.certs, zdhcLevel3: true } },
    );
  }

  if (input.renewablePct < 80) {
    testScenario(
      'Increase captive solar/wind power share to 80%',
      'Transitioning spinning and finishing electrical load to renewable wheeling slashes Scope 2 batch intensity.',
      { renewablePct: 80 },
    );
  }

  if (input.traceabilityTier < 4) {
    testScenario(
      'Map Tier 4 Farm-to-Fibre custody in DPP ledger',
      'Connecting ginning origin and spinning lot IDs satisfies full EU ESPR supply-chain disclosure rules.',
      { traceabilityTier: 4 },
    );
  }

  if (input.transportMode === 'air') {
    testScenario(
      'Shift export dispatch from air to sea/rail freight',
      'Eliminating air freight removes the steepest downstream transport carbon penalty per garment lot.',
      { transportMode: 'sea_rail' },
    );
  }

  if (input.virginPct > 20) {
    const shifted = normalizeFibreSplit('virginPct', 10, input);
    testScenario(
      'Substitute virgin synthetic share with certified organic or recycled fibre',
      'Replacing high-virgin synthetic blends toward 90% certified/recycled content boosts circularity readiness.',
      shifted,
    );
  }

  recommendations.sort((a, b) => b.gainPts - a.gainPts);

  return {
    totalScore: base.totalScore,
    grade,
    verdict,
    pillars,
    recommendations: recommendations.slice(0, 4),
  };
}
