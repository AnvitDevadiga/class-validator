import { IsDefined, ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';
import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

@ValidatorConstraint({ name: 'isDefined' })
class AlwaysFailsConstraint implements ValidatorConstraintInterface {
  validate(): boolean {
    return false;
  }
}

function FailsAsIsDefined(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: AlwaysFailsConstraint,
    });
  };
}

class IsDefinedContextTarget {
  @IsDefined({ context: { defined: true } })
  @FailsAsIsDefined({ message: 'name failed the custom check', context: { custom: true } })
  name: string;
}

describe('ValidationExecutor IsDefined context handling', () => {
  const validator = new Validator();

  it('should keep only the custom constraint context under the isDefined key when the value is present', async () => {
    const object = new IsDefinedContextTarget();
    object.name = 'present';

    const errors = await validator.validate(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(Object.keys(errors[0].constraints)).toEqual(['isDefined']);
    expect(errors[0].contexts).toEqual({ isDefined: { custom: true } });
  });
});
