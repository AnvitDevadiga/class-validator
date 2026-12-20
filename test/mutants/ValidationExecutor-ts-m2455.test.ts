import { IsNotEmpty } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor validationError.value option', () => {
  it('should keep the value in validation error when validationError: { value: true } is set', () => {
    class MyClass {
      @IsNotEmpty()
      title: string = '';
    }

    const model = new MyClass();
    model.title = '';
    return validator.validate(model, { validationError: { value: true } }).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].property).toEqual('title');
      expect(errors[0].value).toEqual('');
    });
  });
});
