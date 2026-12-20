import { isPromise } from '../../src/utils/is-promise.util';

describe('isPromise (mutant m2178: ConditionalExpression p !== null -> true)', () => {
  it('returns false for null', () => {
    expect(isPromise(null)).toBe(false);
  });

  it('returns true for a thenable object', () => {
    expect(isPromise({ then: () => undefined })).toBe(true);
  });
});
