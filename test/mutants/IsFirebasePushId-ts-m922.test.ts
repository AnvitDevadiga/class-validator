import { isFirebasePushId } from '../../src/decorator/string/IsFirebasePushId';

describe('IsFirebasePushId validator', () => {
  it('should return true for a 20 character web-safe string', () => {
    expect(isFirebasePushId('abcdefghijklmnopqrst')).toBe(true);
  });

  it('should return false for a 20 character string with a trailing non-web-safe character', () => {
    expect(isFirebasePushId('aaaaaaaaaaaaaaaaaaa!')).toBe(false);
  });
});
