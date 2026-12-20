import { isObject } from '../../src/decorator/typechecker/IsObject';

describe('isObject', () => {
  it('should return true for a function value', () => {
    expect(isObject(() => undefined)).toBe(true);
    expect(isObject(class MyClass {})).toBe(true);
  });

  it('should return true for a plain object', () => {
    expect(isObject({})).toBe(true);
  });

  it('should return false for null, undefined, arrays and primitives', () => {
    expect(isObject(null)).toBe(false);
    expect(isObject(undefined)).toBe(false);
    expect(isObject([])).toBe(false);
    expect(isObject('value')).toBe(false);
    expect(isObject(1)).toBe(false);
  });
});
