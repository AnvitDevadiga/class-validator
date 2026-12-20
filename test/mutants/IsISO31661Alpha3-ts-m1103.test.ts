import { isISO31661Alpha3 } from '../../src/decorator/string/IsISO31661Alpha3';

describe('isISO31661Alpha3 validator', () => {
  it('should return true for a valid ISO 3166-1 alpha-3 country code', () => {
    expect(isISO31661Alpha3('DEU')).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(isISO31661Alpha3(276)).toBe(false);
  });

  it('should return false for an unassigned country code', () => {
    expect(isISO31661Alpha3('XXX')).toBe(false);
  });
});
