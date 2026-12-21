import { Validator } from '../../src/validation/Validator';
import { IsTimeZone } from '../../src/decorator/string/IsTimeZone';

class IsTimeZoneTarget {
  @IsTimeZone()
  timeZone: any;
}

describe('IsTimeZone default message', () => {
  const validator = new Validator();

  it('should report the default message text for an invalid time zone', () => {
    const target = new IsTimeZoneTarget();
    target.timeZone = 'Not/AZone';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(Object.values(errors[0].constraints)).toEqual(['timeZone must be a valid IANA time-zone']);
  });
});
