import { getFromContainer, useContainer } from '../../src/container';

describe('user container falsy instance without options (m23)', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should return undefined without throwing when the user container returns a falsy instance and no options are set', () => {
    class UnsetOptionsService {
      value = 'default';
    }
    const get = jest.fn().mockReturnValue(undefined);
    useContainer({ get });

    let instance: any;
    expect(() => {
      instance = getFromContainer(UnsetOptionsService);
    }).not.toThrow();

    expect(get).toHaveBeenCalledWith(UnsetOptionsService);
    expect(instance).toBeUndefined();
  });
});
