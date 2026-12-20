import { getFromContainer } from '../../src/container';

describe('default container', () => {
  it('should create the instance once and reuse it for later lookups of the same class', () => {
    class CachedService {
      value = 'cached';
    }

    const first = getFromContainer(CachedService);
    const second = getFromContainer(CachedService);

    expect(first).toBeInstanceOf(CachedService);
    expect(first.value).toEqual('cached');
    expect(second).toBe(first);
  });
});
