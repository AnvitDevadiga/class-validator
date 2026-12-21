import { IS_LONGITUDE, isLongitude } from '../../src/decorator/common/IsLongitude';

describe('IS_LONGITUDE', () => {
  it('should be the name of the isLongitude validator', () => {
    expect(IS_LONGITUDE).toBe('isLongitude');
    expect(IS_LONGITUDE.length).toBeGreaterThan(0);
  });

  it('should still validate a longitude within range', () => {
    expect(isLongitude('10.5')).toBe(true);
    expect(isLongitude('181')).toBe(false);
  });
});
