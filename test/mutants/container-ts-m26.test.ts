import { getFromContainer, useContainer } from '../../src/container';

describe('user container errors with fallbackOnErrors enabled (m26)', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should fall back to the default container when the user container throws and fallbackOnErrors is true', () => {
    class ErrorFallbackService {
      value = 'default';
    }
    const get = jest.fn().mockImplementation(() => {
      throw new Error('user container failed');
    });
    useContainer({ get }, { fallbackOnErrors: true });

    let instance: any;
    expect(() => {
      instance = getFromContainer(ErrorFallbackService);
    }).not.toThrow();

    expect(get).toHaveBeenCalledWith(ErrorFallbackService);
    expect(instance).toBeInstanceOf(ErrorFallbackService);
    expect(instance.value).toEqual('default');
  });
});
