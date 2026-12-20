import { isLatLong } from '../../src/decorator/common/IsLatLong';

describe('isLatLong', () => {
  it('should return true for a valid "latitude,longitude" string', () => {
    expect(isLatLong('39.8102,-98.5566')).toBe(true);
  });

  it('should return false for a string that is not a latitude,longitude pair', () => {
    expect(isLatLong('foo')).toBe(false);
  });

  it('should return false when the value is not a string', () => {
    expect(isLatLong(123 as any)).toBe(false);
    expect(isLatLong(null as any)).toBe(false);
    expect(isLatLong(undefined as any)).toBe(false);
  });
});
