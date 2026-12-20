import { getFromContainer, useContainer } from '../../src/container';

describe('user container fallback', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should fall back to the default container when the user container returns a falsy instance and fallback is enabled', () => {
    class FallbackService {
      value = 'fallback';
    }
    const get = jest.fn().mockReturnValue(undefined);
    useContainer({ get }, { fallback: true });

    const instance = getFromContainer(FallbackService);

    expect(get).toHaveBeenCalledWith(FallbackService);
    expect(instance).toBeInstanceOf(FallbackService);
    expect(instance.value).toEqual('fallback');
  });
});
