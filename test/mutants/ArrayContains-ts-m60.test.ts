import { arrayContains } from '../../src/decorator/array/ArrayContains';

describe('arrayContains', () => {
  it('should return false when only some of the values are contained in the array', () => {
    expect(arrayContains(['a'], ['a', 'b'])).toBe(false);
    expect(arrayContains([1, 2], [1, 3])).toBe(false);
  });

  it('should return true when all values are contained in the array', () => {
    expect(arrayContains(['a', 'b', 'c'], ['a', 'b'])).toBe(true);
  });

  it('should return false when the given value is not an array', () => {
    expect(arrayContains(undefined, ['a'])).toBe(false);
    expect(arrayContains(null, ['a'])).toBe(false);
  });
});
