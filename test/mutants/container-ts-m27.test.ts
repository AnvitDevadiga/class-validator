import { getFromContainer, useContainer } from '../../src/container';

describe('user container errors without fallbackOnErrors (m27)', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should rethrow the error when the user container throws and fallbackOnErrors is not set', () => {
    class ErrorRethrowService {
      value = 'default';
    }
    const get = jest.fn().mockImplementation(() => {
      throw new Error('user container failed');
    });
    useContainer({ get });

    expect(() => getFromContainer(ErrorRethrowService)).toThrow('user container failed');
    expect(get).toHaveBeenCalledWith(ErrorRethrowService);
  });
});
