import { Validator } from '../../src/validation/Validator';
import { registerDecorator } from '../../src/register-decorator';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';

const validator = new Validator();

function IsAsyncAlwaysFalse(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'isAsyncAlwaysFalse',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(): Promise<boolean> {
          return Promise.resolve(false);
        },
        defaultMessage(): string {
          return 'async failed';
        },
      },
    });
  };
}

class MyAsyncModel {
  @IsAsyncAlwaysFalse()
  name = 'Paul';
}

describe('async custom validator without context', () => {
  it('should not add contexts when the constraint has no context', async () => {
    expect.assertions(3);
    const model = new MyAsyncModel();

    const errors = await validator.validate(model);

    expect(errors.length).toEqual(1);
    expect(errors[0].constraints).toEqual({ isAsyncAlwaysFalse: 'async failed' });
    expect(errors[0].contexts).toBeUndefined();
  });
});
