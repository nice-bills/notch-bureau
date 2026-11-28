// v1 limit rule, kept simple and explainable (see PLAN.md).
// Limit = 30% of verified average monthly income over 90 days, capped by the Notch score (src/score.js); no score = 50 USDC.
import { notchScore, STARTER_CAP_USDC, HARD_CAP_USDC } from './score.js';
export const FIRST_CAP_USDC = STARTER_CAP_USDC;
export { HARD_CAP_USDC };
export const SHARE = 0.3;
// A Seeker holder has put real money on the table (a ~$450 phone that is checked on chain, one phone per credit line), so their
// affordable share and their first-timer cap are both x1.5: a modest uplift, never a way past the hard cap.
export const SEEKER_MULTIPLIER = 1.5;
const DAY = 86400_000;

// Static FX for the prototype; replaced by a live rate feed later.
export const USD_PER = { USD: 1, USDC: 1, GHS: 0.065, NGN: 0.00065, KES: 0.0077, EUR: 1.08, GBP: 1.27 };

// events: [{ amount, currency, date, weight? }]. `weight` (0..1, default 1) is how much of a credit counts: statements
// give 1 for earned income and a fraction for regular peer transfers (src/income.js); other sources leave it out.
//
// signals (statement sources only, from src/income.js; optional):
//   incomeRegularity        months with income / 3        -> scales the limit by 0.5 + 0.5 * regularity
//   bettingShareOfSpend     betting stakes / all spend    -> scales by max(0, 1 - 2 * share): half the spend on betting = 0
//   loanRepaymentsPerMonth  existing loan repayments      -> deducted from monthly income BEFORE the 30% share
//   avgEodBalance           average end-of-day balance    -> computed and reported, not used in the limit yet
// seeker: true (a verified Seeker Genesis Token, see src/underwriter.js) multiplies both the 30% share and the cap by SEEKER_MULTIPLIER.
export function computeLimit(events, { now = new Date(), repaidOnTime = 0, repaidLate = 0, frozen = false, signals = null, seeker = false } = {}) {
  if (frozen) return { limitUsdc: 0, monthlyUsd: 0, score: notchScore({ frozen }).score };
  const recent = events.filter((e) => now - e.date <= 90 * DAY && USD_PER[e.currency]);
  const totalUsd = recent.reduce((s, e) => s + e.amount * (e.weight ?? 1) * USD_PER[e.currency], 0);
  const monthlyUsd = totalUsd / 3;
  const boost = seeker ? SEEKER_MULTIPLIER : 1;
  const { score, capUsdc } = notchScore({ repaidOnTime, repaidLate });
  const cap = Math.min(HARD_CAP_USDC, capUsdc * boost);
  let affordable = monthlyUsd;
  let factor = 1;
  if (signals) {
    const cur = USD_PER[signals.currency] ?? 0;
    affordable = Math.max(0, monthlyUsd - (signals.loanRepaymentsPerMonth || 0) * cur);
    factor = (0.5 + 0.5 * (signals.incomeRegularity ?? 1)) * Math.max(0, 1 - 2 * (signals.bettingShareOfSpend || 0));
  }
  const limitUsdc = Math.floor(Math.min(cap, affordable * SHARE * boost * factor) * 100) / 100;
  return { limitUsdc, monthlyUsd: Math.round(monthlyUsd * 100) / 100, score };
}
