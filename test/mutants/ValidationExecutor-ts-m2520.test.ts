import { ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';
import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

@ValidatorConstraint({ name: 'asyncAlwaysFails', async: true })
class AsyncAlwaysFailsConstraint implements ValidatorConstraintInterface {
  validate(): Promise<boolean> {
    return Promise.resolve(false);
  }
}

function AsyncFails(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: AsyncAlwaysFailsConstraint,
    });
  };
}

class AsyncContextTarget {
  @AsyncFails({ message: 'name failed the async check', context: { async: true } })
  name: string;
}

describe('ValidationExecutor async custom constraint context handling', () => {
  const validator = new Validator();

  it('should store the custom constraint context under its constraint key when an async validator fails', async () => {
    const object = new AsyncContextTarget();
    object.name = 'present';

    const errors = await validator.validate(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ asyncAlwaysFails: 'name failed the async check' });
    expect(errors[0].contexts).toEqual({ asyncAlwaysFails: { async: true } });
  });
});
