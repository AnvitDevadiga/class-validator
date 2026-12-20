import { Validator } from '../../src/validation/Validator';
import { IsISO31661Alpha3 } from '../../src/decorator/string/IsISO31661Alpha3';

class IsISO31661Alpha3Target {
  @IsISO31661Alpha3()
  code: any;
}

describe('IsISO31661Alpha3 default message', () => {
  const validator = new Validator();

  it('should report the default message for an invalid country code', () => {
    const target = new IsISO31661Alpha3Target();
    target.code = 'XXX';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(Object.values(errors[0].constraints)).toEqual(['code must be a valid ISO31661 Alpha3 code']);
  });
});
