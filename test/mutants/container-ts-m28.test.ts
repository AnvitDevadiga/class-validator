import { getFromContainer, useContainer } from '../../src/container';

describe('user container errors without options (m28)', () => {
  afterEach(() => {
    useContainer(undefined as any);
  });

  it('should rethrow the original error when the user container throws and no options are set', () => {
    class ErrorWithoutOptionsService {
      value = 'default';
    }
    const get = jest.fn().mockImplementation(() => {
      throw new Error('user container failed');
    });
    useContainer({ get });

    expect(() => getFromContainer(ErrorWithoutOptionsService)).toThrow('user container failed');
    expect(get).toHaveBeenCalledWith(ErrorWithoutOptionsService);
  });
});
