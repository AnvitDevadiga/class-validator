import { Validator } from '../../src/validation/Validator';
import { registerDecorator } from '../../src/register-decorator';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';

const validator = new Validator();

describe('async each validator with context', () => {
  function IsAlwaysInvalidAsync(validationOptions?: ValidationOptions) {
    return function (object: object, propertyName: string): void {
      registerDecorator({
        target: object.constructor,
        propertyName: propertyName,
        options: validationOptions,
        name: 'isAlwaysInvalidAsync',
        validator: {
          validate(): Promise<boolean> {
            return Promise.resolve(false);
          },
        },
      });
    };
  }

  class MyClass {
    @IsAlwaysInvalidAsync({ each: true, context: { foo: 'bar' }, message: 'item is invalid' })
    tags: string[];
  }

  it('should record the context on the error when an async each validation fails', () => {
    expect.assertions(3);
    const model = new MyClass();
    model.tags = ['a', 'b'];

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].constraints).toEqual({ isAlwaysInvalidAsync: 'item is invalid' });
      expect(errors[0].contexts).toEqual({ isAlwaysInvalidAsync: { foo: 'bar' } });
    });
  });
});
