import { isMilitaryTime } from '../../src/decorator/string/IsMilitaryTime';

describe('isMilitaryTime', () => {
  it('should return false when a digit follows the minutes', () => {
    expect(isMilitaryTime('12:309')).toBe(false);
    expect(isMilitaryTime('12309')).toBe(false);
  });
});
