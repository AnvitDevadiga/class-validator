import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber decimal place counting', () => {
  it('should return false when a fractional number exceeds maxDecimalPlaces', () => {
    // 1.23 has 2 decimal places, which exceeds maxDecimalPlaces: 1
    expect(isNumber(1.23, { maxDecimalPlaces: 1 })).toBe(false);
    expect(isNumber(0.5, { maxDecimalPlaces: 0 })).toBe(false);
  });
});
