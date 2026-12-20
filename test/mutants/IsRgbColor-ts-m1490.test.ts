import { IsRgbColor, validateSync } from '../../src';

class IsRgbColorPercentTarget {
  @IsRgbColor(false)
  color: string;

  constructor(color: string) {
    this.color = color;
  }
}

describe('IsRgbColor includePercentValues constraint', () => {
  it('should reject rgb percent values when the decorator is given false', () => {
    const errors = validateSync(new IsRgbColorPercentTarget('rgb(5%,5%,5%)'));
    expect(errors.length).toBe(1);
    expect(errors[0].constraints).toEqual({ isRgbColor: 'color must be RGB color' });
  });

  it('should accept rgb values without percents when the decorator is given false', () => {
    const errors = validateSync(new IsRgbColorPercentTarget('rgb(5,5,5)'));
    expect(errors.length).toBe(0);
  });
});
