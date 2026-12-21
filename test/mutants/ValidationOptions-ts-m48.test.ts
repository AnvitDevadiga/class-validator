import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('returns true for an object that has only the each key', () => {
    expect(isValidationOptions({ each: true })).toBe(true);
  });
});
