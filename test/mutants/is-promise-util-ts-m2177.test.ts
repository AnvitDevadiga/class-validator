import { isPromise } from '../../src/utils/is-promise.util';

describe('isPromise (mutant m2177: LogicalOperator && -> ||)', () => {
  it('returns false for a number', () => {
    expect(isPromise(5)).toBe(false);
  });

  it('returns false for null', () => {
    expect(isPromise(null)).toBe(false);
  });

  it('returns true for a thenable object', () => {
    expect(isPromise({ then: () => undefined })).toBe(true);
  });
});
