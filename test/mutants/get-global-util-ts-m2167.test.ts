import { getGlobal } from '../../src/utils/get-global.util';

describe('getGlobal', () => {
  it('should return undefined without throwing when window and self are not defined and no other global object is defined', () => {
    const globalObject = global;
    const globalThisDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'globalThis');
    const globalDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'global');
    const windowDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'window');
    const selfDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'self');
    let result: unknown;
    let error: unknown;
    Reflect.deleteProperty(globalObject, 'globalThis');
    Reflect.deleteProperty(globalObject, 'global');
    Reflect.deleteProperty(globalObject, 'window');
    Reflect.deleteProperty(globalObject, 'self');
    try {
      result = getGlobal();
    } catch (e) {
      error = e;
    } finally {
      if (windowDescriptor) {
        Object.defineProperty(globalObject, 'window', windowDescriptor);
      }
      if (selfDescriptor) {
        Object.defineProperty(globalObject, 'self', selfDescriptor);
      }
      if (globalThisDescriptor) {
        Object.defineProperty(globalObject, 'globalThis', globalThisDescriptor);
      }
      if (globalDescriptor) {
        Object.defineProperty(globalObject, 'global', globalDescriptor);
      }
    }
    expect(error).toBeUndefined();
    expect(result).toBeUndefined();
  });
});
