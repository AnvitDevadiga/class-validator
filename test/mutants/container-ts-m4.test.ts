import { getFromContainer } from '../../src/container';

describe('default container', () => {
  it('should return the same instance for the same class on repeated lookups', () => {
    class MyService {
      value = 'service';
    }

    const first = getFromContainer(MyService);
    const second = getFromContainer(MyService);

    expect(first).toBeInstanceOf(MyService);
    expect(first.value).toEqual('service');
    expect(second).toBe(first);
  });
});
