// Notch score: a credit score built from the borrower's OWN repayment record on chain (CreditLine.repaid_on_time,
// repaid_late, defaulted). No repayment yet = no score: a first-timer is judged by the statement alone, at the starter cap.
//
//   score = 550 + 50 x on-time repayments - 75 x late repayments, kept within 300..850; a default sets it to 300.
//   cap   = 50 USDC below 600, then doubles every 50 points: 600 -> 100, 650 -> 200, 700 -> 400, 750 -> 800,
//           800 -> 1600, 850 -> 2000 (the hard cap).
//
// The score sets how much Notch TRUSTS the borrower (the cap). The statement still sets what they can AFFORD (30% of
// income); the limit is the lower of the two. With no late payments this is exactly the old "each on-time repayment
// doubles the cap" rule; a late payment now costs 1.5 on-time ones. The app shows the same number (app/src/score.ts,
// kept equal by app/test/score.test.ts), so what a borrower sees is what the sealed server uses.
export const STARTER_CAP_USDC = 50;
export const HARD_CAP_USDC = 2000;
export const SCORE_MIN = 300;
export const SCORE_MAX = 850;

export function notchScore({ repaidOnTime = 0, repaidLate = 0, frozen = false } = {}) {
  if (frozen) return { score: SCORE_MIN, band: 'Defaulted', capUsdc: 0 };
  if (!repaidOnTime && !repaidLate) return { score: null, band: 'No score yet', capUsdc: STARTER_CAP_USDC };
  const score = Math.max(SCORE_MIN, Math.min(SCORE_MAX, 550 + 50 * repaidOnTime - 75 * repaidLate));
  const capUsdc = score < 600 ? STARTER_CAP_USDC : Math.min(HARD_CAP_USDC, STARTER_CAP_USDC * 2 ** Math.floor((score - 550) / 50));
  const band = score >= 800 ? 'Excellent' : score >= 700 ? 'Good' : score >= 600 ? 'Fair' : 'Building';
  return { score, band, capUsdc };
}
