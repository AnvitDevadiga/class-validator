import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class ValueModel {
  @IsString()
  prop: string;
}

describe('ValidationExecutor validationError value disabled', () => {
  const validator = new Validator();

  it('should not set value on a validation error when validationError.value is false', async () => {
    const model = new ValueModel();
    model.prop = 5 as any;

    const errors = await validator.validate(model, { validationError: { value: false } });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toEqual('prop');
    expect(errors[0].value).toBeUndefined();
    expect(errors[0].constraints).toEqual({ isString: 'prop must be a string' });
  });
});
