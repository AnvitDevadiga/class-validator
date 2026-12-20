import { getGlobal } from '../../src/utils/get-global.util';

describe('getGlobal', () => {
  it('should return self when globalThis, global and window are not defined and self is defined', () => {
    const globalObject = global;
    const globalThisDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'globalThis');
    const globalDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'global');
    const windowDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'window');
    const selfDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'self');
    const selfSentinel = { name: 'self-sentinel' };
    let result: unknown;
    let error: unknown;
    Reflect.deleteProperty(globalObject, 'globalThis');
    Reflect.deleteProperty(globalObject, 'global');
    Reflect.deleteProperty(globalObject, 'window');
    Object.defineProperty(globalObject, 'self', { value: selfSentinel, configurable: true, writable: true });
    try {
      result = getGlobal();
    } catch (e) {
      error = e;
    } finally {
      Reflect.deleteProperty(globalObject, 'self');
      if (selfDescriptor) {
        Object.defineProperty(globalObject, 'self', selfDescriptor);
      }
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
    expect(result).toBe(selfSentinel);
  });
});
