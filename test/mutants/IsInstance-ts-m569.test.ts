import { isInstance } from '../../src/decorator/object/IsInstance';

describe('isInstance', () => {
  it('should return false when the target is a non-function truthy value', () => {
    expect(isInstance({}, 'not a constructor' as any)).toBe(false);
    expect(isInstance({}, {} as any)).toBe(false);
    expect(isInstance({}, 42 as any)).toBe(false);
  });
});
