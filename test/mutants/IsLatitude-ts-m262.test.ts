import { isLatitude } from '../../src/decorator/common/IsLatitude';

describe('isLatitude', () => {
  it('should return false when a numeric value is out of the latitude range', () => {
    expect(isLatitude(91 as any)).toBe(false);
    expect(isLatitude(-100 as any)).toBe(false);
  });

  it('should return false when a string value is not a latitude', () => {
    expect(isLatitude('abc')).toBe(false);
    expect(isLatitude('91')).toBe(false);
  });
});
