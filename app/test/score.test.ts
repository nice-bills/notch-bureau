import { describe, expect, it } from 'vitest';
import { nextStep, notchScore } from '../src/score';
// @ts-expect-error plain JS module from the sealed server, no types
import { notchScore as enclaveScore } from '../../enclave/src/score.js';

describe('Notch score', () => {
  it('is the same number the sealed server uses', () => {
    for (let on = 0; on <= 8; on++) for (let late = 0; late <= 4; late++) for (const frozen of [false, true]) {
      expect(notchScore({ repaidOnTime: on, repaidLate: late, frozen })).toEqual(enclaveScore({ repaidOnTime: on, repaidLate: late, frozen }));
    }
  });
  it('names the next step', () => {
    expect(nextStep(notchScore())).toEqual({ score: 600, capUsdc: 100 });
    expect(nextStep(notchScore({ repaidOnTime: 1 }))).toEqual({ score: 650, capUsdc: 200 });
    expect(nextStep(notchScore({ repaidOnTime: 2, repaidLate: 1 }))).toEqual({ score: 600, capUsdc: 100 });
    expect(nextStep(notchScore({ repaidOnTime: 6 }))).toBeNull();
  });
});
