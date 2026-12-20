import { isTimeZone } from '../../src/decorator/string/IsTimeZone';

describe('isTimeZone', () => {
  it('should return true for a valid IANA timezone string', () => {
    expect(isTimeZone('Europe/London')).toBe(true);
  });

  it('should return false for a string that is not a valid IANA timezone', () => {
    expect(isTimeZone('Not/AZone')).toBe(false);
  });

  it('should return false for a non-string number', () => {
    expect(isTimeZone(123)).toBe(false);
  });

  it('should return false for null', () => {
    expect(isTimeZone(null)).toBe(false);
  });

  it('should return false for an object', () => {
    expect(isTimeZone({ timeZone: 'Europe/London' })).toBe(false);
  });
});
