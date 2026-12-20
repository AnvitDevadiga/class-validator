import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true when any validation option key is present', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ message: 'wrong' })).toBe(true);
    expect(isValidationOptions({ groups: ['a'] })).toBe(true);
    expect(isValidationOptions({ always: true })).toBe(true);
    expect(isValidationOptions({ context: {} })).toBe(true);
    expect(isValidationOptions({ validateIf: () => true })).toBe(true);
  });

  it('should return false when no validation option key is present', () => {
    expect(isValidationOptions({ foo: 'bar' })).toBe(false);
    expect(isValidationOptions({})).toBe(false);
  });
});
