import { isNumber } from '../../src/decorator/typechecker/IsNumber';

describe('isNumber maxDecimalPlaces comparison', () => {
  it('should return false when decimal places exceed maxDecimalPlaces', () => {
    // 1.555 has 3 decimal places, which exceeds maxDecimalPlaces: 2
    expect(isNumber(1.555, { maxDecimalPlaces: 2 })).toBe(false);
    expect(isNumber(1.5, { maxDecimalPlaces: 0 })).toBe(false);
  });

  it('should return true when decimal places do not exceed maxDecimalPlaces', () => {
    expect(isNumber(1.5, { maxDecimalPlaces: 2 })).toBe(true);
    expect(isNumber(3, { maxDecimalPlaces: 0 })).toBe(true);
  });
});
