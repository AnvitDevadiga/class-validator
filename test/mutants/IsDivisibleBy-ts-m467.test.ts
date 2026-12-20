import { isDivisibleBy } from '../../src/decorator/number/IsDivisibleBy';

describe('isDivisibleBy mutant m467', () => {
  it('returns false for a numeric string even when it is divisible', () => {
    expect(isDivisibleBy('10', 5)).toBe(false);
  });

  it('returns true for a number that is divisible', () => {
    expect(isDivisibleBy(10, 5)).toBe(true);
  });
});
