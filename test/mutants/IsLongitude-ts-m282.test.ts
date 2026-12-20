import { isLongitude } from '../../src/decorator/common/IsLongitude';

describe('isLongitude', () => {
  it('should return true for a longitude within range', () => {
    expect(isLongitude('10.5')).toBe(true);
    expect(isLongitude('-180')).toBe(true);
  });

  it('should return false when the value is out of the longitude range', () => {
    expect(isLongitude('181')).toBe(false);
    expect(isLongitude('-180.5')).toBe(false);
  });

  it('should return false when the value is not a string or number', () => {
    expect(isLongitude(undefined as any)).toBe(false);
    expect(isLongitude(null as any)).toBe(false);
    expect(isLongitude([10] as any)).toBe(false);
  });
});
