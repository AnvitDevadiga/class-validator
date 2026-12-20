import { ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';
import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

@ValidatorConstraint({ name: 'asyncFirst' })
class AsyncAlwaysFailsFirstConstraint implements ValidatorConstraintInterface {
  validate(): Promise<boolean> {
    return Promise.resolve(false);
  }
}

@ValidatorConstraint({ name: 'asyncSecond' })
class AsyncAlwaysFailsSecondConstraint implements ValidatorConstraintInterface {
  validate(): Promise<boolean> {
    return Promise.resolve(false);
  }
}

function FailsAsyncFirst(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: AsyncAlwaysFailsFirstConstraint,
    });
  };
}

function FailsAsyncSecond(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: AsyncAlwaysFailsSecondConstraint,
    });
  };
}

class TwoAsyncContextTarget {
  @FailsAsyncFirst({ context: { first: true } })
  @FailsAsyncSecond({ context: { second: true } })
  name: string;
}

describe('ValidationExecutor async custom constraint contexts', () => {
  const validator = new Validator();

  it('should keep the context of every failing async constraint on the same property', async () => {
    const object = new TwoAsyncContextTarget();
    object.name = 'value';

    const errors = await validator.validate(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(Object.keys(errors[0].constraints).sort()).toEqual(['asyncFirst', 'asyncSecond']);
    expect(errors[0].contexts).toEqual({
      asyncFirst: { first: true },
      asyncSecond: { second: true },
    });
  });
});
