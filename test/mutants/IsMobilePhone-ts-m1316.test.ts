import { isMobilePhone } from '../../src/decorator/string/IsMobilePhone';

describe('isMobilePhone', () => {
  it('should return true for a valid mobile phone number string', () => {
    expect(isMobilePhone('+14155552671', 'en-US')).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(isMobilePhone(14155552671, 'en-US')).toBe(false);
  });
});
