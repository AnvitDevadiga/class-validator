import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber decimal place counting', () => {
  it('should return false when a fractional number has more decimal places than maxDecimalPlaces', () => {
    // 1.5 has 1 decimal place, which exceeds maxDecimalPlaces: 0, so the decimal count must be taken
    expect(isNumber(1.5, { maxDecimalPlaces: 0 })).toBe(false);
    expect(isNumber(-2.25, { maxDecimalPlaces: 1 })).toBe(false);
  });

  it('should return true when an integer is checked against maxDecimalPlaces 0', () => {
    expect(isNumber(3, { maxDecimalPlaces: 0 })).toBe(true);
  });
});
