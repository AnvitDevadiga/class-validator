import { maxDate } from '../../src/decorator/date/MaxDate';

describe('maxDate validator', () => {
  it('should accept a date equal to the maximum date', () => {
    const limit = new Date('2020-01-01T00:00:00.000Z');
    expect(maxDate(new Date('2020-01-01T00:00:00.000Z'), limit)).toBe(true);
  });

  it('should accept a date equal to the maximum date returned by a function', () => {
    expect(maxDate(new Date('2020-01-01T00:00:00.000Z'), () => new Date('2020-01-01T00:00:00.000Z'))).toBe(true);
  });

  it('should accept a date before the maximum date and reject one after it', () => {
    const limit = new Date('2020-01-01T00:00:00.000Z');
    expect(maxDate(new Date('2019-12-31T00:00:00.000Z'), limit)).toBe(true);
    expect(maxDate(new Date('2020-01-02T00:00:00.000Z'), limit)).toBe(false);
  });
});
