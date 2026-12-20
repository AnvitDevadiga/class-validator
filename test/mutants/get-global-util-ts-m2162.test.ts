import { getGlobal } from '../../src/utils/get-global.util';

describe('getGlobal', () => {
  it('should return undefined without throwing when window is not defined and no other global object is defined', () => {
    const globalObject = global;
    const globalThisDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'globalThis');
    const globalDescriptor = Object.getOwnPropertyDescriptor(globalObject, 'global');
    let result: unknown;
    let error: unknown;
    Reflect.deleteProperty(globalObject, 'globalThis');
    Reflect.deleteProperty(globalObject, 'global');
    try {
      result = getGlobal();
    } catch (e) {
      error = e;
    } finally {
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
