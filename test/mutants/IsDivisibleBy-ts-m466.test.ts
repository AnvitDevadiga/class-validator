import { isDivisibleBy } from '../../src/decorator/number/IsDivisibleBy';

describe('isDivisibleBy', () => {
  it('should return false when the divisor is not a number even if the value is', () => {
    expect(isDivisibleBy(4, '2' as any)).toBe(false);
    expect(isDivisibleBy(6, '3' as any)).toBe(false);
  });
});
