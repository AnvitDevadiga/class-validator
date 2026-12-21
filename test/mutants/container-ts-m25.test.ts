import { getFromContainer, useContainer } from '../../src/container';

describe('user container errors without fallbackOnErrors', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should rethrow the error from the user container when fallbackOnErrors is not set', () => {
    class ErrorService {
      value = 'default';
    }
    const get = jest.fn().mockImplementation(() => {
      throw new Error('user container failed');
    });
    useContainer({ get });

    expect(() => getFromContainer(ErrorService)).toThrow('user container failed');
    expect(get).toHaveBeenCalledWith(ErrorService);
  });
});
