import { isPort } from '../../src/decorator/string/IsPort';

describe('isPort function', () => {
  it('should return true for a valid port number string', () => {
    expect(isPort('8080')).toBe(true);
  });

  it('should return false for a non-port string', () => {
    expect(isPort('abc')).toBe(false);
  });

  it('should return false for a number even when it is a valid port', () => {
    expect(isPort(8080)).toBe(false);
  });

  it('should return false for null and undefined', () => {
    expect(isPort(null)).toBe(false);
    expect(isPort(undefined)).toBe(false);
  });
});
