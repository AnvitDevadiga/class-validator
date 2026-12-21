import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true for an object containing the context key', () => {
    expect(isValidationOptions({ context: 'value' })).toBe(true);
  });

  it('should return false for an object without any validation option key', () => {
    expect(isValidationOptions({ unrelated: true })).toBe(false);
  });
});
