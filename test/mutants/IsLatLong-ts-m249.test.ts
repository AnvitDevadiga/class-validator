import { isLatLong } from '../../src/decorator/common/IsLatLong';

describe('isLatLong', () => {
  it('should return false when the value is a non-string boolean', () => {
    expect(isLatLong(true as any)).toBe(false);
  });
});
