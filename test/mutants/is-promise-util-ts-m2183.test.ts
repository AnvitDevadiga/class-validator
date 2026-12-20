import { isPromise } from '../../src/utils/is-promise.util';

describe('isPromise mutant m2183', () => {
  it('returns false for a plain object without a then method', () => {
    expect(isPromise({})).toBe(false);
  });

  it('returns true for a plain object with a then method', () => {
    expect(isPromise({ then: () => undefined })).toBe(true);
  });
});
