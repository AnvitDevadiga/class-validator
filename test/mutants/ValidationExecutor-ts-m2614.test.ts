import { IsString, MinLength } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class MinLengthContextTarget {
  @IsString({ context: { passed: true } })
  @MinLength(10, { context: { failed: true } })
  name: string;
}

describe('ValidationExecutor context mapping for passing constraints', () => {
  const validator = new Validator();

  it('should only map the context of the failing constraint', async () => {
    const object = new MinLengthContextTarget();
    object.name = 'short';

    const errors = await validator.validate(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(Object.keys(errors[0].constraints)).toEqual(['minLength']);
    expect(errors[0].contexts).toEqual({ minLength: { failed: true } });
  });
});
