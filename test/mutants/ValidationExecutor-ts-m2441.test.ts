import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class TargetModel {
  @IsString()
  prop: string;
}

describe('ValidationExecutor validationError target explicitly true', () => {
  const validator = new Validator();

  it('should set target on a validation error when validationError.target is true', async () => {
    const model = new TargetModel();
    model.prop = 5 as any;

    const errors = await validator.validate(model, { validationError: { target: true } });
    expect(errors).toHaveLength(1);
    expect(errors[0].target).toBe(model);
    expect(errors[0].property).toEqual('prop');
    expect(errors[0].value).toEqual(5);
    expect(errors[0].constraints).toEqual({ isString: 'prop must be a string' });
  });
});
