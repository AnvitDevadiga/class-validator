import { isInstance } from '../../src/decorator/object/IsInstance';

describe('isInstance', () => {
  it('should return false when the target is a truthy non-function value', () => {
    expect(isInstance(new Date(), {} as any)).toBe(false);
    expect(isInstance('value', 'not a constructor' as any)).toBe(false);
  });
});
