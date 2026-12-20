import { isDivisibleBy } from '../../src/decorator/number/IsDivisibleBy';

describe('isDivisibleBy', () => {
  it('should return true for a number divisible by the given number', () => {
    expect(isDivisibleBy(4, 2)).toBe(true);
    expect(isDivisibleBy(9, 3)).toBe(true);
  });

  it('should return false for a number not divisible by the given number', () => {
    expect(isDivisibleBy(5, 2)).toBe(false);
  });

  it('should return false when the value is a string even if it is divisible', () => {
    expect(isDivisibleBy('4' as any, 2)).toBe(false);
  });
});
