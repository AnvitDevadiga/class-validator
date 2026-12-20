import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return false for falsy values', () => {
    expect(isValidationOptions(undefined)).toBe(false);
    expect(isValidationOptions(null)).toBe(false);
  });

  it('should return true for an object containing a validation option key without context', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ message: 'msg' })).toBe(true);
    expect(isValidationOptions({ groups: ['admin'] })).toBe(true);
    expect(isValidationOptions({ always: true })).toBe(true);
    expect(isValidationOptions({ validateIf: () => true })).toBe(true);
  });

  it('should return false for an object without any validation option key', () => {
    expect(isValidationOptions({ unrelated: 1 })).toBe(false);
  });
});
