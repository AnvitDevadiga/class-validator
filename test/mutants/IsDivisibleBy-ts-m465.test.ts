import { isDivisibleBy } from '../../src/decorator/number/IsDivisibleBy';

describe('isDivisibleBy', () => {
  it('should return false when the value is not a number even if its digits are divisible', () => {
    expect(isDivisibleBy('4', 2)).toBe(false);
    expect(isDivisibleBy(null, 2)).toBe(false);
    expect(isDivisibleBy(undefined, 2)).toBe(false);
  });

  it('should return true for a number divisible by the given number', () => {
    expect(isDivisibleBy(6, 3)).toBe(true);
  });
});
