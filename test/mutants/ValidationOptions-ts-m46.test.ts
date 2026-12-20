import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true when each or message key is present', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ message: 'bad value' })).toBe(true);
  });

  it('should return false when no validation option key is present', () => {
    expect(isValidationOptions({ foo: 'bar' })).toBe(false);
    expect(isValidationOptions({})).toBe(false);
  });

  it('should return false for a falsy value', () => {
    expect(isValidationOptions(undefined)).toBe(false);
  });
});
