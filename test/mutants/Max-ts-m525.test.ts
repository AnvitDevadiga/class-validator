import { max } from '../../src/decorator/number/Max';

describe('max validator', () => {
  it('should accept a number less than or equal to the maximum', () => {
    expect(max(5, 10)).toBe(true);
    expect(max(10, 10)).toBe(true);
  });

  it('should reject a number greater than the maximum', () => {
    expect(max(11, 10)).toBe(false);
  });

  it('should reject a non-number maximum', () => {
    expect(max(5, '10' as unknown as number)).toBe(false);
  });
});
