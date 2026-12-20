import { isMobilePhone } from '../../src/decorator/string/IsMobilePhone';

describe('isMobilePhone', () => {
  it('should return false when the given value is not a string', () => {
    expect(isMobilePhone(4155552671, 'en-US')).toBe(false);
    expect(isMobilePhone(undefined, 'en-US')).toBe(false);
    expect(isMobilePhone(null, 'en-US')).toBe(false);
  });

  it('should return false when the string is not a valid mobile phone number', () => {
    expect(isMobilePhone('not a phone', 'en-US')).toBe(false);
  });

  it('should return true when the string is a valid mobile phone number', () => {
    expect(isMobilePhone('+14155552671', 'en-US')).toBe(true);
  });
});
