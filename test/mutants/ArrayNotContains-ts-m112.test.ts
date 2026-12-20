import { arrayNotContains } from '../../src/decorator/array/ArrayNotContains';

describe('arrayNotContains', () => {
  it('should return false when any of the given values is contained in the array', () => {
    expect(arrayNotContains(['a'], ['a', 'b'])).toBe(false);
    expect(arrayNotContains([1, 2], [1, 3])).toBe(false);
  });

  it('should return true when none of the given values is contained in the array', () => {
    expect(arrayNotContains(['a', 'b'], ['c', 'd'])).toBe(true);
  });

  it('should return false when the given value is not an array', () => {
    expect(arrayNotContains(undefined, ['a'])).toBe(false);
    expect(arrayNotContains(null, ['a'])).toBe(false);
  });
});
