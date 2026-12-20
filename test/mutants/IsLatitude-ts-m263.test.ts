import { isLatitude } from '../../src/decorator/common/IsLatitude';

describe('isLatitude', () => {
  it('should return false when the value is neither a number nor a string', () => {
    expect(isLatitude(['10'] as any)).toBe(false);
    expect(isLatitude([10] as any)).toBe(false);
    expect(isLatitude({ toString: () => '10' } as any)).toBe(false);
  });
});
