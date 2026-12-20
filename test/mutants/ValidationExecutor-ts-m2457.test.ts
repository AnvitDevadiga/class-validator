import { IsNotEmpty } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class ValueOptionModel {
  @IsNotEmpty()
  title: string = '';
}

describe('ValidationExecutor validation error value option', () => {
  const validator = new Validator();

  it('should set value on a property error when validationError.value is true', async () => {
    const model = new ValueOptionModel();

    const errors = await validator.validate(model, {
      validationError: { value: true },
    });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toEqual('title');
    expect(errors[0].value).toEqual('');
    expect(errors[0].constraints).toEqual({ isNotEmpty: 'title should not be empty' });
  });
});
