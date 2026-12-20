import { minDate } from '../../src/decorator/date/MinDate';

describe('minDate validator', () => {
  it('should accept a date equal to the minimum date', () => {
    const limit = new Date('2020-01-01T00:00:00.000Z');
    expect(minDate(new Date('2020-01-01T00:00:00.000Z'), limit)).toBe(true);
  });

  it('should accept a date equal to the minimum date returned by a function', () => {
    expect(minDate(new Date('2020-01-01T00:00:00.000Z'), () => new Date('2020-01-01T00:00:00.000Z'))).toBe(true);
  });

  it('should reject a date before the minimum date and accept one after it', () => {
    const limit = new Date('2020-01-01T00:00:00.000Z');
    expect(minDate(new Date('2019-12-31T00:00:00.000Z'), limit)).toBe(false);
    expect(minDate(new Date('2020-01-02T00:00:00.000Z'), limit)).toBe(true);
  });
});
