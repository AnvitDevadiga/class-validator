import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber maxDecimalPlaces rejection', () => {
  it('should return false when a fractional number exceeds maxDecimalPlaces', () => {
    // 1.234 has 3 decimal places, which exceeds maxDecimalPlaces: 2, so the check must reject it
    expect(isNumber(1.234, { maxDecimalPlaces: 2 })).toBe(false);
    expect(isNumber(0.125, { maxDecimalPlaces: 2 })).toBe(false);
  });

  it('should return true when a fractional number is within maxDecimalPlaces', () => {
    expect(isNumber(1.23, { maxDecimalPlaces: 2 })).toBe(true);
  });
});
