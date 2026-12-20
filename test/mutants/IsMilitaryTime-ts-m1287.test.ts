import { isMilitaryTime } from '../../src/decorator/string/IsMilitaryTime';

describe('isMilitaryTime', () => {
  it('should return false for non-string values', () => {
    expect(isMilitaryTime(1230)).toBe(false);
    expect(isMilitaryTime(null)).toBe(false);
    expect(isMilitaryTime(undefined)).toBe(false);
  });

  it('should return false for strings that are not military times', () => {
    expect(isMilitaryTime('abc')).toBe(false);
    expect(isMilitaryTime('24:00')).toBe(false);
  });

  it('should return true for valid military times', () => {
    expect(isMilitaryTime('1230')).toBe(true);
    expect(isMilitaryTime('23:59')).toBe(true);
  });
});
