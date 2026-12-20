import { Validate, ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor async constraints with validateSync', () => {
  const validator = new Validator();

  it('should skip async custom constraints and not call validate when running validateSync', () => {
    const validateSpy = jest.fn().mockResolvedValue(false);

    @ValidatorConstraint({ name: 'asyncNeverCalled', async: true })
    class AsyncNeverCalledConstraint implements ValidatorConstraintInterface {
      validate(value: any): Promise<boolean> {
        return validateSpy(value);
      }
    }

    class MyClass {
      @Validate(AsyncNeverCalledConstraint)
      someProperty: string = 'anything';
    }

    const model = new MyClass();
    const errors = validator.validateSync(model);

    expect(errors).toHaveLength(0);
    expect(validateSpy).toHaveBeenCalledTimes(0);
  });
});
