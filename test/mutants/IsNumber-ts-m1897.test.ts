import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber maxDecimalPlaces enforcement', () => {
  it('should return false when a fractional number exceeds maxDecimalPlaces', () => {
    // 1.5 has 1 decimal place, which exceeds maxDecimalPlaces: 0, so the check must reject it
    expect(isNumber(1.5, { maxDecimalPlaces: 0 })).toBe(false);
    expect(isNumber(1.555, { maxDecimalPlaces: 2 })).toBe(false);
  });

  it('should return true when a fractional number is within maxDecimalPlaces', () => {
    expect(isNumber(1.5, { maxDecimalPlaces: 1 })).toBe(true);
    expect(isNumber(3, { maxDecimalPlaces: 0 })).toBe(true);
  });
});
