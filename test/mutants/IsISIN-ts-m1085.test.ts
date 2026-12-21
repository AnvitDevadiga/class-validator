import { IsISIN } from '../../src/decorator/string/IsISIN';
import { Validator } from '../../src/validation/Validator';

class IsISINTarget {
  @IsISIN()
  prop: any;
}

describe('IsISIN default message', () => {
  const validator = new Validator();

  it('should build the default message naming the property', () => {
    const target = new IsISINTarget();
    target.prop = 'INVALID';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(Object.values(errors[0].constraints ?? {})).toEqual(['prop must be an ISIN (stock/security identifier)']);
  });
});
