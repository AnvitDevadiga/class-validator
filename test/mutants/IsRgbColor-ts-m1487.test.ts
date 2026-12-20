import { isRgbColor } from '../../src/decorator/string/IsRgbColor';

describe('IsRgbColor includePercentValues option', () => {
  it('should reject rgb percent values when includePercentValues is false', () => {
    expect(isRgbColor('rgb(5%,5%,5%)', false)).toBe(false);
  });

  it('should accept rgb percent values when includePercentValues is true', () => {
    expect(isRgbColor('rgb(5%,5%,5%)', true)).toBe(true);
  });
});
