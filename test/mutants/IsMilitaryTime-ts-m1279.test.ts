import { isMilitaryTime } from '../../src/decorator/string/IsMilitaryTime';

describe('isMilitaryTime', () => {
  it('should return true for a valid military time in the format HH:MM or HHMM', () => {
    expect(isMilitaryTime('10:22')).toBe(true);
    expect(isMilitaryTime('2359')).toBe(true);
  });

  it('should return false when extra characters precede the time', () => {
    expect(isMilitaryTime('x12:30')).toBe(false);
    expect(isMilitaryTime('a1230')).toBe(false);
  });

  it('should return false when extra characters follow the time', () => {
    expect(isMilitaryTime('12:30x')).toBe(false);
    expect(isMilitaryTime('1230 pm')).toBe(false);
  });

  it('should return false when the given value is not a string', () => {
    expect(isMilitaryTime(1230)).toBe(false);
    expect(isMilitaryTime(undefined)).toBe(false);
  });
});
