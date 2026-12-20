import { isPromise } from '../../src/utils/is-promise.util';

describe('isPromise mutant m2180', () => {
  it('returns false for a function that has a then method', () => {
    const thenableFn = Object.assign(() => undefined, { then: () => undefined });

    expect(isPromise(thenableFn)).toBe(false);
  });

  it('returns true for a plain object with a then method', () => {
    expect(isPromise({ then: () => undefined })).toBe(true);
  });
});
