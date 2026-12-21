import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true when the object has a message key', () => {
    expect(isValidationOptions({ message: 'custom message' })).toBe(true);
  });

  it('should return false when the value is falsy', () => {
    expect(isValidationOptions(undefined)).toBe(false);
    expect(isValidationOptions(null)).toBe(false);
  });
});
