import { Validator } from '../../src/validation/Validator';
import { IsISO31661Alpha2 } from '../../src/decorator/string/IsISO31661Alpha2';

class IsISO31661Alpha2Target {
  @IsISO31661Alpha2()
  code: any;
}

describe('IsISO31661Alpha2 constraint name', () => {
  const validator = new Validator();

  it('should report the constraint under the name isISO31661Alpha2', () => {
    const target = new IsISO31661Alpha2Target();
    target.code = 'XX';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(Object.keys(errors[0].constraints)).toEqual(['isISO31661Alpha2']);
  });
});
