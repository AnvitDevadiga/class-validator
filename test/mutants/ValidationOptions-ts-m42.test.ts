import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true for an object containing a validation option key', () => {
    expect(isValidationOptions({ message: 'msg' })).toBe(true);
    expect(isValidationOptions({ each: true })).toBe(true);
    expect(isValidationOptions({ groups: ['admin'] })).toBe(true);
    expect(isValidationOptions({ always: true })).toBe(true);
    expect(isValidationOptions({ context: { role: 'admin' } })).toBe(true);
    expect(isValidationOptions({ validateIf: () => true })).toBe(true);
  });

  it('should return false for an object without any validation option key', () => {
    expect(isValidationOptions({ unrelated: 1 })).toBe(false);
  });
});
