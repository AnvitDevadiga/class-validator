import { isPositive } from '../../src/decorator/number/IsPositive';

describe('isPositive', () => {
  it('should return true for a number greater than zero', () => {
    expect(isPositive(1)).toBe(true);
    expect(isPositive(0.5)).toBe(true);
  });

  it('should return false for zero', () => {
    expect(isPositive(0)).toBe(false);
  });

  it('should return false for a negative number', () => {
    expect(isPositive(-1)).toBe(false);
  });

  it('should return false when the value is not a number', () => {
    expect(isPositive('1' as any)).toBe(false);
  });
});
