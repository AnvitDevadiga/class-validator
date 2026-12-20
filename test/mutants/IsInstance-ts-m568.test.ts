import { isInstance } from '../../src/decorator/object/IsInstance';

describe('isInstance', () => {
  it('should return false when the target is not a constructor function', () => {
    expect(isInstance({}, {} as any)).toBe(false);
    expect(isInstance('value', 'not a constructor' as any)).toBe(false);
  });

  it('should return a falsy value when the target is missing', () => {
    expect(isInstance({}, undefined as any)).toBeFalsy();
    expect(isInstance({}, null as any)).toBeFalsy();
  });

  it('should return true for an instance of the target constructor', () => {
    class MyClass {}
    expect(isInstance(new MyClass(), MyClass)).toBe(true);
  });

  it('should return false for a value that is not an instance of the target constructor', () => {
    class MyClass {}
    expect(isInstance({}, MyClass)).toBe(false);
  });
});
