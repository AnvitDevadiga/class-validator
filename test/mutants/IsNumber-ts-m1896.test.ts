import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber with maxDecimalPlaces', () => {
  it('should return false when a fractional number has more decimal places than maxDecimalPlaces', () => {
    // 1.555 has 3 decimal places, which exceeds maxDecimalPlaces: 2, so the check must run
    expect(isNumber(1.555, { maxDecimalPlaces: 2 })).toBe(false);
    expect(isNumber(-0.125, { maxDecimalPlaces: 2 })).toBe(false);
  });

  it('should return true when a fractional number is within maxDecimalPlaces', () => {
    expect(isNumber(1.5, { maxDecimalPlaces: 2 })).toBe(true);
    expect(isNumber(2, { maxDecimalPlaces: 0 })).toBe(true);
  });
});
