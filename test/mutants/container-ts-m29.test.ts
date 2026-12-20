import { getFromContainer, useContainer } from '../../src/container';

describe('user container errors with fallbackOnErrors (m29)', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should fall back to the default container when the user container throws and fallbackOnErrors is enabled', () => {
    class FallbackOnErrorsService {
      value = 'default';
    }
    const get = jest.fn().mockImplementation(() => {
      throw new Error('user container failed');
    });
    useContainer({ get }, { fallbackOnErrors: true });

    const instance = getFromContainer(FallbackOnErrorsService);

    expect(get).toHaveBeenCalledWith(FallbackOnErrorsService);
    expect(instance).toBeInstanceOf(FallbackOnErrorsService);
    expect(instance.value).toEqual('default');
  });
});
