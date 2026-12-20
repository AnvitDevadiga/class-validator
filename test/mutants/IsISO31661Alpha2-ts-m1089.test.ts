import { isISO31661Alpha2 } from '../../src/decorator/string/IsISO31661Alpha2';

describe('isISO31661Alpha2 validator', () => {
  it('should return true for a valid ISO 3166-1 alpha-2 country code', () => {
    expect(isISO31661Alpha2('DE')).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(isISO31661Alpha2(276)).toBe(false);
  });

  it('should return false for an unassigned country code', () => {
    expect(isISO31661Alpha2('XX')).toBe(false);
  });
});
