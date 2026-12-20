import { Validate, ValidatorConstraint } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';
import { ValidatorConstraintInterface } from '../../src';

const validator = new Validator();

describe('ValidationExecutor', () => {
  it('should not report async custom constraint errors when every item passes validate', async () => {
    @ValidatorConstraint({ name: 'customAsyncContainsHelloConstraint', async: true })
    class CustomAsyncContainsHelloConstraint implements ValidatorConstraintInterface {
      validate(value: any): Promise<boolean> {
        return Promise.resolve(String(value).includes('hello'));
      }
    }

    class MyClass {
      @Validate(CustomAsyncContainsHelloConstraint, {
        each: true,
      })
      someProperty: string[];
    }

    const model = new MyClass();
    model.someProperty = ['hello', 'hello world'];
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(0);
  });
});
