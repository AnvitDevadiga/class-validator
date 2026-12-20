import { isNegative } from '../../src/decorator/number/IsNegative';

describe('isNegative', () => {
  it('should return true for a number smaller than zero', () => {
    expect(isNegative(-1)).toBe(true);
    expect(isNegative(-0.5)).toBe(true);
  });

  it('should return false for zero', () => {
    expect(isNegative(0)).toBe(false);
  });

  it('should return false for a positive number', () => {
    expect(isNegative(1)).toBe(false);
  });

  it('should return false when the value is not a number', () => {
    expect(isNegative('-1' as any)).toBe(false);
  });
});
