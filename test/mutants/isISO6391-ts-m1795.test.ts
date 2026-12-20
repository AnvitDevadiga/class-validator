import { isISO6391 } from '../../src/decorator/string/isISO6391';

describe('isISO6391 function', () => {
  it('should return true for a valid ISO 639-1 language code', () => {
    expect(isISO6391('en')).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(isISO6391(123)).toBe(false);
  });

  it('should return false for null and undefined', () => {
    expect(isISO6391(null)).toBe(false);
    expect(isISO6391(undefined)).toBe(false);
  });

  it('should return false for an unassigned two-letter string', () => {
    expect(isISO6391('zz')).toBe(false);
  });
});
