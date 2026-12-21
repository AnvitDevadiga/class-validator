import { Validator } from '../../src/validation/Validator';
import { IsISO31661Alpha2 } from '../../src/decorator/string/IsISO31661Alpha2';

class IsISO31661Alpha2Target {
  @IsISO31661Alpha2()
  code: any;
}

describe('IsISO31661Alpha2 default message', () => {
  const validator = new Validator();

  it('should report the default message for an invalid country code', () => {
    const target = new IsISO31661Alpha2Target();
    target.code = 'XX';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(Object.values(errors[0].constraints)).toEqual(['code must be a valid ISO31661 Alpha2 code']);
  });
});
