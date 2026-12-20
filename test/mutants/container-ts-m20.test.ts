import { getFromContainer, useContainer } from '../../src/container';

describe('user container falsy instance with fallback', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should use the default container when the user container returns null and fallback is enabled', () => {
    class NullFallbackService {
      value = 'default';
    }
    const get = jest.fn().mockReturnValue(null);
    useContainer({ get }, { fallback: true });

    const instance = getFromContainer(NullFallbackService);

    expect(get).toHaveBeenCalledWith(NullFallbackService);
    expect(instance).toBeInstanceOf(NullFallbackService);
    expect(instance.value).toEqual('default');
  });
});
