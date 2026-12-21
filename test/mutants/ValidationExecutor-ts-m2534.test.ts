import { Validator } from '../../src/validation/Validator';
import { registerDecorator } from '../../src/register-decorator';
import { ValidationOptions } from '../../src/decorator/ValidationOptions';

const validator = new Validator();

describe('async custom validator with each option', () => {
  function IsPositiveAsync(validationOptions?: ValidationOptions) {
    return function (object: object, propertyName: string): void {
      registerDecorator({
        target: object.constructor,
        propertyName: propertyName,
        options: validationOptions,
        name: 'isPositiveAsync',
        validator: {
          validate(value: any): Promise<boolean> | boolean {
            return value === 2 ? true : Promise.resolve(value > 0);
          },
        },
      });
    };
  }

  class MyClass {
    @IsPositiveAsync({ each: true })
    values: number[];
  }

  it('should pass when every array item is valid, mixing promise and plain results', async () => {
    const model = new MyClass();
    model.values = [1, 2, 3];

    const errors = await validator.validate(model);

    expect(errors).toEqual([]);
  });

  it('should fail with the constraint when one array item is invalid', async () => {
    const model = new MyClass();
    model.values = [1, -2, 3];

    const errors = await validator.validate(model);

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('values');
    expect(Object.keys(errors[0].constraints)).toEqual(['isPositiveAsync']);
  });
});
