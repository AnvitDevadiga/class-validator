import { getFromContainer, useContainer } from '../../src/container';

describe('user container instance', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should return the truthy instance from the user container even when fallback is enabled', () => {
    class FallbackOnlyService {
      value = 'default';
    }
    const userInstance = { value: 'user' };
    const get = jest.fn().mockReturnValue(userInstance);
    useContainer({ get }, { fallback: true });

    const instance = getFromContainer(FallbackOnlyService);

    expect(get).toHaveBeenCalledWith(FallbackOnlyService);
    expect(instance).toBe(userInstance);
    expect(instance.value).toEqual('user');
  });
});
