import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true for an object containing the always key', () => {
    expect(isValidationOptions({ always: true })).toBe(true);
  });

  it('should return false for an object without any validation option key', () => {
    expect(isValidationOptions({ unrelated: true })).toBe(false);
  });
});
