import { ValidationTypes } from '../../src/validation/ValidationTypes';

class ExtendedValidationTypes extends ValidationTypes {
  static RESERVED_ALIAS = 'getMessage';
}

describe('ValidationTypes.isValid getMessage guard', () => {
  it('should return false for getMessage even when it is listed as a static value', () => {
    expect(ExtendedValidationTypes.isValid('getMessage')).toBe(false);
  });
});
