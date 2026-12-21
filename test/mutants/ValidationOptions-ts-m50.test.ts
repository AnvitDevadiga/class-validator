import { isValidationOptions } from '../../src/decorator/ValidationOptions';

describe('isValidationOptions', () => {
  it('should return true when the groups key is present', () => {
    expect(isValidationOptions({ groups: ['a'] })).toBe(true);
    expect(isValidationOptions({ groups: [] })).toBe(true);
  });
});
