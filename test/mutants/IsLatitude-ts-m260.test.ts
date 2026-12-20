import { isLatitude } from '../../src/decorator/common/IsLatitude';

describe('isLatitude', () => {
  it('should return true for a latitude within range', () => {
    expect(isLatitude('10.5')).toBe(true);
    expect(isLatitude('-90')).toBe(true);
  });

  it('should return false when the value is out of the latitude range', () => {
    expect(isLatitude('91')).toBe(false);
    expect(isLatitude('-90.5')).toBe(false);
  });

  it('should return false when the value is not a string or number', () => {
    expect(isLatitude(undefined as any)).toBe(false);
    expect(isLatitude(null as any)).toBe(false);
  });
});
