import { ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';
import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

@ValidatorConstraint({ name: 'asyncContextFails' })
class AsyncContextFailsConstraint implements ValidatorConstraintInterface {
  validate(): Promise<boolean> {
    return Promise.resolve(false);
  }
}

function FailsAsyncWithContext(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: AsyncContextFailsConstraint,
    });
  };
}

class AsyncContextTarget {
  @FailsAsyncWithContext({ context: { severity: 'high', code: 42 } })
  name: string;
}

describe('ValidationExecutor async custom constraint context object', () => {
  const validator = new Validator();

  it('should store the metadata context as a plain object for a failing async constraint', async () => {
    const object = new AsyncContextTarget();
    object.name = 'value';

    const errors = await validator.validate(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(Object.keys(errors[0].constraints)).toEqual(['asyncContextFails']);
    expect(errors[0].contexts).toEqual({
      asyncContextFails: { severity: 'high', code: 42 },
    });
    expect(Object.prototype.toString.call(errors[0].contexts?.asyncContextFails)).toBe('[object Object]');
  });
});
