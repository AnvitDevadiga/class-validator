import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return false for falsy values', () => {
    expect(isValidationOptions(undefined)).toBe(false);
    expect(isValidationOptions(null)).toBe(false);
  });

  it('should return true for an object containing a validation option key', () => {
    expect(isValidationOptions({ message: 'msg' })).toBe(true);
  });
});
