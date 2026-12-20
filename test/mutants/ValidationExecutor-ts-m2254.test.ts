import { IsString } from '../../src/decorator/typechecker/IsString';
import { Validator } from '../../src/validation/Validator';

class AlwaysDefaultTarget {
  @IsString()
  prop: any;
}

describe('ValidationExecutor always default', () => {
  const validator = new Validator();

  it('should not validate an ungrouped property when another group is requested and always is not set', async () => {
    const target = new AlwaysDefaultTarget();
    target.prop = 1;

    const errors = await validator.validate(target, { groups: ['B'], forbidUnknownValues: false });
    expect(errors).toHaveLength(0);
  });

  it('should validate an ungrouped property and report its constraint when no groups are requested', async () => {
    const target = new AlwaysDefaultTarget();
    target.prop = 1;

    const errors = await validator.validate(target, { forbidUnknownValues: false });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('prop');
    expect(errors[0].constraints).toEqual({ isString: 'prop must be a string' });
  });
});
