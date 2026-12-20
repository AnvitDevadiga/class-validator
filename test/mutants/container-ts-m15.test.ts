import { getFromContainer, useContainer } from '../../src/container';

describe('user container', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should return the instance from the user container when one is set', () => {
    class CustomService {
      value = 'default';
    }
    const customInstance = { value: 'custom' };
    const get = jest.fn().mockReturnValue(customInstance);
    useContainer({ get });

    const instance = getFromContainer(CustomService);

    expect(get).toHaveBeenCalledWith(CustomService);
    expect(instance).toBe(customInstance);
    expect(instance.value).toEqual('custom');
  });
});
