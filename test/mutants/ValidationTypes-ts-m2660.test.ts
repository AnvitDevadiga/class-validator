import { ValidationTypes } from '../../src/validation/ValidationTypes';

class ExtendedValidationTypes extends ValidationTypes {
  static RESERVED_ALIAS = 'getMessage';
  static OTHER_RESERVED_ALIAS = 'isValid';
}

describe('ValidationTypes.isValid', () => {
  it('should return true for a known validation type', () => {
    expect(ValidationTypes.isValid('customValidation')).toBe(true);
    expect(ValidationTypes.isValid('nestedValidation')).toBe(true);
  });

  it('should return false for reserved method names', () => {
    expect(ValidationTypes.isValid('isValid')).toBe(false);
    expect(ValidationTypes.isValid('getMessage')).toBe(false);
  });

  it('should return false for reserved method names even when they are listed as static values', () => {
    expect(ExtendedValidationTypes.isValid('getMessage')).toBe(false);
    expect(ExtendedValidationTypes.isValid('isValid')).toBe(false);
  });

  it('should return false for an unknown validation type', () => {
    expect(ValidationTypes.isValid('unknownValidation')).toBe(false);
  });
});
