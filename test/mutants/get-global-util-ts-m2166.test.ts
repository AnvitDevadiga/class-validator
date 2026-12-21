import { getGlobal } from '../../src/utils/get-global.util';

describe('getGlobal', () => {
  it('should return window when globalThis and global are not defined and window is defined', () => {
    const globalObject = global;
    const globalThisDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'globalThis');
    const globalDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'global');
    const windowDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'window');
    const windowSentinel = { name: 'window-sentinel' };
    let result: unknown;
    let error: unknown;
    Reflect.deleteProperty(globalObject, 'globalThis');
    Reflect.deleteProperty(globalObject, 'global');
    Object.defineProperty(globalObject, 'window', { value: windowSentinel, configurable: true, writable: true });
    try {
      result = getGlobal();
    } catch (e) {
      error = e;
    } finally {
      Reflect.deleteProperty(globalObject, 'window');
      if (windowDescriptor) {
        Object.defineProperty(globalObject, 'window', windowDescriptor);
      }
      if (globalThisDescriptor) {
        Object.defineProperty(globalObject, 'globalThis', globalThisDescriptor);
      }
      if (globalDescriptor) {
        Object.defineProperty(globalObject, 'global', globalDescriptor);
      }
    }
    expect(error).toBeUndefined();
    expect(result).toBe(windowSentinel);
  });
});
