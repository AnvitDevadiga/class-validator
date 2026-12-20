import { isISIN } from '../../src/decorator/string/IsISIN';

describe('isISIN', () => {
  it('should return true for a valid ISIN string', () => {
    expect(isISIN('US0378331005')).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(isISIN(12345)).toBe(false);
  });
});
