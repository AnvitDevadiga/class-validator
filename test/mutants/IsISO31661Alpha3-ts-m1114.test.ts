import { Validator } from '../../src/validation/Validator';
import { IsISO31661Alpha3 } from '../../src/decorator/string/IsISO31661Alpha3';

class IsISO31661Alpha3MessageTarget {
  @IsISO31661Alpha3()
  country: any;
}

describe('IsISO31661Alpha3 default message text', () => {
  const validator = new Validator();

  it('should use the full default message for an invalid country code', () => {
    const target = new IsISO31661Alpha3MessageTarget();
    target.country = 'XXX';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints.isISO31661Alpha3).toBe('country must be a valid ISO31661 Alpha3 code');
  });
});
