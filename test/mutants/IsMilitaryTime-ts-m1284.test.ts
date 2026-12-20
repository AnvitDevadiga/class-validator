import { isMilitaryTime } from '../../src/decorator/string/IsMilitaryTime';

describe('isMilitaryTime', () => {
  it('should return true for a valid military time without a colon', () => {
    expect(isMilitaryTime('1230')).toBe(true);
    expect(isMilitaryTime('0000')).toBe(true);
    expect(isMilitaryTime('2359')).toBe(true);
  });
});
