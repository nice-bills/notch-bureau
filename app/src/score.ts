// Notch score, as the sealed server computes it (enclave/src/score.js; app/test/score.test.ts keeps the two equal).
// Built only from the borrower's own repayment record on chain. No repayment yet = no score, and the starter cap.
export const STARTER_CAP_USDC = 50;
export const HARD_CAP_USDC = 2000;
export const SCORE_MIN = 300;
export const SCORE_MAX = 850;

export type NotchScore = { score: number | null; band: string; capUsdc: number };

export function notchScore({ repaidOnTime = 0, repaidLate = 0, frozen = false }: { repaidOnTime?: number; repaidLate?: number; frozen?: boolean } = {}): NotchScore {
  if (frozen) return { score: SCORE_MIN, band: 'Defaulted', capUsdc: 0 };
  if (!repaidOnTime && !repaidLate) return { score: null, band: 'No score yet', capUsdc: STARTER_CAP_USDC };
  const score = Math.max(SCORE_MIN, Math.min(SCORE_MAX, 550 + 50 * repaidOnTime - 75 * repaidLate));
  const capUsdc = score < 600 ? STARTER_CAP_USDC : Math.min(HARD_CAP_USDC, STARTER_CAP_USDC * 2 ** Math.floor((score - 550) / 50));
  const band = score >= 800 ? 'Excellent' : score >= 700 ? 'Good' : score >= 600 ? 'Fair' : 'Building';
  return { score, band, capUsdc };
}

/** The next step up: the score that unlocks a bigger cap, and that cap. null at the top. */
export function nextStep(s: NotchScore): { score: number; capUsdc: number } | null {
  if (s.capUsdc >= HARD_CAP_USDC || s.band === 'Defaulted') return null;
  const at = s.score === null || s.score < 600 ? 600 : Math.floor(s.score / 50) * 50 + 50;
  return { score: at, capUsdc: Math.min(HARD_CAP_USDC, STARTER_CAP_USDC * 2 ** Math.floor((at - 550) / 50)) };
}
