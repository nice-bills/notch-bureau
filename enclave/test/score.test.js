import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notchScore } from '../src/score.js';
import { computeLimit } from '../src/underwrite.js';

test('no repayment yet: no score, starter cap', () => {
  assert.deepEqual(notchScore({}), { score: null, band: 'No score yet', capUsdc: 50 });
});

test('on-time repayments raise the score and double the cap every 50 points', () => {
  const caps = [1, 2, 3, 4, 5, 6, 7].map((n) => notchScore({ repaidOnTime: n }));
  assert.deepEqual(caps.map((c) => c.score), [600, 650, 700, 750, 800, 850, 850]);
  assert.deepEqual(caps.map((c) => c.capUsdc), [100, 200, 400, 800, 1600, 2000, 2000]);
});

test('a late repayment costs 75 points', () => {
  assert.deepEqual(notchScore({ repaidOnTime: 2, repaidLate: 1 }), { score: 575, band: 'Building', capUsdc: 50 });
  assert.equal(notchScore({ repaidLate: 5 }).score, 300);
});

test('a default: score 300, nothing to borrow', () => {
  assert.deepEqual(notchScore({ repaidOnTime: 6, frozen: true }), { score: 300, band: 'Defaulted', capUsdc: 0 });
});

test('the score caps the limit; the statement still sets what is affordable', () => {
  const now = new Date('2026-11-01T00:00:00Z');
  const ev = [0, 30, 60].map((d) => ({ amount: 3000, currency: 'USD', date: new Date(now - d * 86400_000) }));
  assert.equal(computeLimit(ev, { now }).limitUsdc, 50);
  assert.equal(computeLimit(ev, { now, repaidOnTime: 2 }).limitUsdc, 200);
  assert.equal(computeLimit(ev, { now, repaidOnTime: 2, repaidLate: 1 }).limitUsdc, 50);
  assert.equal(computeLimit(ev, { now, repaidOnTime: 6 }).limitUsdc, 900); // 30% of 3000: income is the limit here
});
