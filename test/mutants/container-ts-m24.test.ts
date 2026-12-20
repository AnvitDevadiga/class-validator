import { getFromContainer, useContainer } from '../../src/container';

describe('user container falsy instance without fallback', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should return the undefined instance from the user container when fallback is disabled', () => {
    class FallbackService {
      value = 'fallback';
    }
    const get = jest.fn().mockReturnValue(undefined);
    useContainer({ get }, { fallback: false });

    const instance = getFromContainer(FallbackService);

    expect(get).toHaveBeenCalledWith(FallbackService);
    expect(instance).toBeUndefined();
  });
});
