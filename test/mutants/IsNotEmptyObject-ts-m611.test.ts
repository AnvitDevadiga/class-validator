import { isNotEmptyObject } from '../../src/decorator/object/IsNotEmptyObject';

describe('isNotEmptyObject', () => {
  it('returns false for an object whose only properties are inherited', () => {
    const value = Object.create({ inherited: 1 });

    expect(isNotEmptyObject(value)).toBe(false);
  });

  it('returns true for an object with an own property', () => {
    expect(isNotEmptyObject({ a: 1 })).toBe(true);
  });
});
