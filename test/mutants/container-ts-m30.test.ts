import { getFromContainer, useContainer } from '../../src/container';

describe('user container error fallback', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should fall back to the default container when the user container throws and fallbackOnErrors is enabled', () => {
    class ErrorFallbackService {
      value = 'error-fallback';
    }
    const get = jest.fn().mockImplementation(() => {
      throw new Error('user container failure');
    });
    useContainer({ get }, { fallbackOnErrors: true });

    const instance = getFromContainer(ErrorFallbackService);

    expect(get).toHaveBeenCalledWith(ErrorFallbackService);
    expect(instance).toBeInstanceOf(ErrorFallbackService);
    expect(instance.value).toEqual('error-fallback');
  });
});
