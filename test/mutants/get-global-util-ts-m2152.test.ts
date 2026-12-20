import { getGlobal } from '../../src/utils/get-global.util';

describe('getGlobal', () => {
  it('should return the global object when globalThis is available', () => {
    expect(getGlobal()).toBe(global);
  });

  it('should fall back to global when globalThis is undefined', () => {
    const descriptor = Object.getOwnPropertyDescriptor(global, 'globalThis');
    let result: unknown;
    let error: unknown;
    Reflect.deleteProperty(global, 'globalThis');
    try {
      result = getGlobal();
    } catch (e) {
      error = e;
    } finally {
      if (descriptor) {
        Object.defineProperty(global, 'globalThis', descriptor);
      }
    }
    expect(error).toBeUndefined();
    expect(result).toBe(global);
  });
});
