import { IsTimeZone } from '../../src/decorator/string/IsTimeZone';
import { Validator } from '../../src/validation/Validator';

class TimeZoneModel {
  @IsTimeZone()
  timeZone: unknown;
}

describe('IsTimeZone', () => {
  it('should report the isTimeZone constraint key for an invalid timezone', () => {
    const model = new TimeZoneModel();
    model.timeZone = 'Not/AZone';
    const errors = new Validator().validateSync(model);
    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('timeZone');
    expect(errors[0].constraints).toEqual({
      isTimeZone: 'timeZone must be a valid IANA time-zone',
    });
  });

  it('should pass for a valid IANA timezone', () => {
    const model = new TimeZoneModel();
    model.timeZone = 'Europe/London';
    expect(new Validator().validateSync(model).length).toBe(0);
  });
});
