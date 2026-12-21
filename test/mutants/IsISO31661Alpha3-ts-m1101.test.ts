import { Validator } from '../../src/validation/Validator';
import { IsISO31661Alpha3, IS_ISO31661_ALPHA_3 } from '../../src/decorator/string/IsISO31661Alpha3';

class IsISO31661Alpha3Target {
  @IsISO31661Alpha3()
  code: any;
}

describe('IsISO31661Alpha3 constraint name', () => {
  const validator = new Validator();

  it('should export the constraint name isISO31661Alpha3', () => {
    expect(IS_ISO31661_ALPHA_3).toBe('isISO31661Alpha3');
  });

  it('should report the isISO31661Alpha3 constraint key for an invalid country code', () => {
    const target = new IsISO31661Alpha3Target();
    target.code = 'XXX';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(Object.keys(errors[0].constraints)).toEqual(['isISO31661Alpha3']);
  });
});
