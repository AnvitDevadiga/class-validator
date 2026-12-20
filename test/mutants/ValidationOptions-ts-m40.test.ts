import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return false for falsy values', () => {
    expect(isValidationOptions(undefined)).toBe(false);
    expect(isValidationOptions(null)).toBe(false);
  });

  it('should return true for an object containing each, message, groups, always, context or validateIf keys', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ context: { role: 'admin' } })).toBe(true);
    expect(isValidationOptions({ validateIf: () => true })).toBe(true);
  });

  it('should return false for an object without any validation option key', () => {
    expect(isValidationOptions({ unrelated: 1 })).toBe(false);
  });
});
