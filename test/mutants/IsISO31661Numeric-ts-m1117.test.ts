import { isISO31661Numeric } from '../../src/decorator/string/IsISO31661Numeric';

describe('isISO31661Numeric', () => {
  it('should return true for a valid ISO 3166-1 numeric country code string', () => {
    expect(isISO31661Numeric('056')).toBe(true);
    expect(isISO31661Numeric('276')).toBe(true);
  });

  it('should return false when the value is not a string', () => {
    expect(isISO31661Numeric(56)).toBe(false);
    expect(isISO31661Numeric(undefined)).toBe(false);
    expect(isISO31661Numeric(null)).toBe(false);
  });

  it('should return false for a string that is not an assigned country code', () => {
    expect(isISO31661Numeric('999')).toBe(false);
    expect(isISO31661Numeric('NL')).toBe(false);
  });
});
