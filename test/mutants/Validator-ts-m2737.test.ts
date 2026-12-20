import { Validator } from '../../src/validation/Validator';
import { ValidationArguments } from '../../src/validation/ValidationArguments';
import { ValidatorConstraint, Validate } from '../../src/decorator/decorators';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';

const validator = new Validator();

describe('Validator.validateSync ignores async validation constraints', () => {
  @ValidatorConstraint({ name: 'alwaysFailsAsync', async: true })
  class AlwaysFailsAsyncConstraint implements ValidatorConstraintInterface {
    validate(value: any, args: ValidationArguments): boolean {
      return false;
    }
  }

  class Model {
    @Validate(AlwaysFailsAsyncConstraint)
    value: string;
  }

  it('should skip constraints flagged as async and return no errors', () => {
    expect.assertions(2);
    const model = new Model();
    model.value = 'anything';
    const errors = validator.validateSync(model);
    expect(errors.length).toEqual(0);
    expect(errors).toEqual([]);
  });
});
