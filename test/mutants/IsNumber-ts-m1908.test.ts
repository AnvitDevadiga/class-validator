import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber rejects values with too many decimal places', () => {
  it('should return false when decimal places exceed maxDecimalPlaces', () => {
    // 1.234 has 3 decimal places, which exceeds maxDecimalPlaces: 2, so the check must reject it
    expect(isNumber(1.234, { maxDecimalPlaces: 2 })).toBe(false);
    expect(isNumber(-0.125, { maxDecimalPlaces: 2 })).toBe(false);
  });

  it('should return true when decimal places do not exceed maxDecimalPlaces', () => {
    expect(isNumber(1.23, { maxDecimalPlaces: 2 })).toBe(true);
    expect(isNumber(5, { maxDecimalPlaces: 0 })).toBe(true);
  });
});
