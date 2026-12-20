import { isISO4217CurrencyCode } from '../../src/decorator/string/is-iso4217-currency-code';

describe('isISO4217CurrencyCode validator', () => {
  it('should return true for a valid ISO 4217 currency code', () => {
    expect(isISO4217CurrencyCode('EUR')).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(isISO4217CurrencyCode(978)).toBe(false);
    expect(isISO4217CurrencyCode(null)).toBe(false);
    expect(isISO4217CurrencyCode(undefined)).toBe(false);
  });

  it('should return false for an unassigned currency code', () => {
    expect(isISO4217CurrencyCode('USS')).toBe(false);
  });
});
