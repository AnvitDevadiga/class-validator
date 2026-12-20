import { Validate, ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor async custom constraint result', () => {
  const validator = new Validator();

  it('should not add an error when an async custom constraint resolves to true', async () => {
    @ValidatorConstraint({ name: 'asyncAlwaysValid', async: true })
    class AsyncAlwaysValidConstraint implements ValidatorConstraintInterface {
      validate(): Promise<boolean> {
        return Promise.resolve(true);
      }
    }

    class MyClass {
      @Validate(AsyncAlwaysValidConstraint)
      someProperty: string = 'anything';
    }

    const model = new MyClass();
    const errors = await validator.validate(model);

    expect(errors).toHaveLength(0);
  });
});
