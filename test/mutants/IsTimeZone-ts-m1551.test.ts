import { isTimeZone } from '../../src/decorator/string/IsTimeZone';

describe('isTimeZone', () => {
  it('should return true for a valid IANA timezone', () => {
    expect(isTimeZone('Europe/London')).toBe(true);
  });

  it('should return false for a string that is not a valid IANA timezone', () => {
    expect(isTimeZone('Not/AZone')).toBe(false);
  });
});
