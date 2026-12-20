import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return false for falsy values', () => {
    expect(isValidationOptions(undefined)).toBe(false);
    expect(isValidationOptions(null)).toBe(false);
  });

  it('should return true for an object containing only one validation option key', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ message: 'msg' })).toBe(true);
    expect(isValidationOptions({ groups: ['a'] })).toBe(true);
  });

  it('should return false for an object containing no validation option keys', () => {
    expect(isValidationOptions({})).toBe(false);
    expect(isValidationOptions({ foo: 'bar' })).toBe(false);
  });
});
