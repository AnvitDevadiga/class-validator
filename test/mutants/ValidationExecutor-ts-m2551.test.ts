import { ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';
import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

@ValidatorConstraint({ name: 'asyncEachContextFails' })
class AsyncEachContextFailsConstraint implements ValidatorConstraintInterface {
  validate(): Promise<boolean> {
    return Promise.resolve(false);
  }
}

function FailsAsyncEachWithContext(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: AsyncEachContextFailsConstraint,
    });
  };
}

class AsyncEachContextTarget {
  @FailsAsyncEachWithContext({ each: true, context: { severity: 'high' } })
  tags: string[];
}

describe('ValidationExecutor async each constraint context', () => {
  const validator = new Validator();

  it('should store the metadata context when an async each constraint fails on an array', async () => {
    const object = new AsyncEachContextTarget();
    object.tags = ['a', 'b'];

    const errors = await validator.validate(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('tags');
    expect(Object.keys(errors[0].constraints)).toEqual(['asyncEachContextFails']);
    expect(errors[0].contexts).toEqual({ asyncEachContextFails: { severity: 'high' } });
  });
});
