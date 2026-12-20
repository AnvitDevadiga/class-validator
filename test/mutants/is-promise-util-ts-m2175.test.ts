import { isPromise } from '../../src/utils/is-promise.util';

describe('isPromise', () => {
  it('should return true when the value is an object with a then function', () => {
    expect(isPromise({ then: () => undefined })).toBe(true);
    expect(isPromise(Promise.resolve(1))).toBe(true);
  });

  it('should return false when the value is null', () => {
    expect(isPromise(null)).toBe(false);
  });

  it('should return false when the value is a function with a then property', () => {
    const fn = Object.assign(() => undefined, { then: () => undefined });
    expect(isPromise(fn)).toBe(false);
  });

  it('should return false when the value is a primitive', () => {
    expect(isPromise(5)).toBe(false);
    expect(isPromise('then')).toBe(false);
    expect(isPromise(undefined)).toBe(false);
  });
});
