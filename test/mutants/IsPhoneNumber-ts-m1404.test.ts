import { Validator } from '../../src/validation/Validator';
import { IsPhoneNumber } from '../../src/decorator/string/IsPhoneNumber';

class IsPhoneNumberNameTarget {
  @IsPhoneNumber('DE')
  prop: any;
}

describe('IsPhoneNumber validation error key', () => {
  const validator = new Validator();

  it('should report the failure under the isPhoneNumber constraint name', () => {
    const errors = validator.validateSync(Object.assign(new IsPhoneNumberNameTarget(), { prop: 'not-a-phone' }));
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('prop');
    expect(Object.keys(errors[0].constraints ?? {})).toEqual(['isPhoneNumber']);
  });

  it('should accept a valid national number for the configured region', () => {
    const errors = validator.validateSync(Object.assign(new IsPhoneNumberNameTarget(), { prop: '015112345678' }));
    expect(errors).toHaveLength(0);
  });
});
