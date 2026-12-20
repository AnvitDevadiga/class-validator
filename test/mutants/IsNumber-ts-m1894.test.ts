import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber without maxDecimalPlaces', () => {
  it('should return true for a tiny fractional number written in exponent notation', () => {
    // 1e-7.toString() is "1e-7" (no '.'), so the decimal-places branch must be skipped when no option is given
    expect(isNumber(1e-7)).toBe(true);
    expect(isNumber(1e-7, {})).toBe(true);
  });

  it('should return true for ordinary fractional numbers when no maxDecimalPlaces is given', () => {
    expect(isNumber(1.5)).toBe(true);
    expect(isNumber(-0.25, {})).toBe(true);
  });
});
