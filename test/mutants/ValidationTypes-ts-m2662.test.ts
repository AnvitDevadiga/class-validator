import { ValidationTypes } from '../../src/validation/ValidationTypes';

class ExtendedValidationTypes extends ValidationTypes {
  static OTHER_RESERVED_ALIAS = 'isValid';
}

describe('ValidationTypes.isValid reserved name guard', () => {
  it('should return false for the isValid method name even when it is listed as a static value', () => {
    expect(ExtendedValidationTypes.isValid('isValid')).toBe(false);
  });
});
