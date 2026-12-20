import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true when each, message or groups key is present', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ message: 'wrong' })).toBe(true);
    expect(isValidationOptions({ groups: ['a'] })).toBe(true);
  });

  it('should return false when no validation option key is present', () => {
    expect(isValidationOptions({ foo: 'bar' })).toBe(false);
    expect(isValidationOptions({})).toBe(false);
  });
});
