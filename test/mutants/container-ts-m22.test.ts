import { getFromContainer, useContainer } from '../../src/container';

describe('getFromContainer', () => {
  it('should return the undefined instance from a user container when no options are given', () => {
    class SomeClass {}
    const userContainer = {
      get: (): any => undefined,
    };
    useContainer(userContainer);

    expect(getFromContainer(SomeClass)).toBeUndefined();
  });
});
