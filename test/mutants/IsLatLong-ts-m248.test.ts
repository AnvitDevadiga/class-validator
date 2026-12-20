import { isLatLong } from '../../src/decorator/common/IsLatLong';

describe('isLatLong', () => {
  it('should return false when the value is a non-string number', () => {
    expect(isLatLong(123 as any)).toBe(false);
  });
});
