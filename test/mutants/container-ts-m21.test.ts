import { getFromContainer, useContainer } from '../../src/container';

describe('user container falsy instance without options', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should return the falsy instance from the user container when no options are set', () => {
    class NoOptionsService {
      value = 'default';
    }
    const get = jest.fn().mockReturnValue(undefined);
    useContainer({ get });

    const instance = getFromContainer(NoOptionsService);

    expect(get).toHaveBeenCalledWith(NoOptionsService);
    expect(instance).toBeUndefined();
  });
});
