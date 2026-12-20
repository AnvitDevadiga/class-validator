import { Validate, ValidatorConstraint } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

@ValidatorConstraint({ name: 'asyncFailure', async: true })
class AsyncFailureConstraint {
  validate(): Promise<boolean> {
    return new Promise(resolve => setTimeout(() => resolve(false), 10));
  }

  defaultMessage(): string {
    return 'async check failed';
  }
}

class MyClass {
  @Validate(AsyncFailureConstraint)
  title: string;
}

describe('ValidationExecutor async custom constraint', () => {
  it('should wait for an async custom constraint before returning errors', () => {
    const model = new MyClass();
    model.title = 'hello';

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].property).toEqual('title');
      expect(errors[0].constraints).toEqual({ asyncFailure: 'async check failed' });
    });
  });
});
