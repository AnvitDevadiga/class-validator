import { Validate, ValidatorConstraint } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';
import { ValidatorConstraintInterface } from '../../src';

const validator = new Validator();

describe('ValidationExecutor', () => {
  it('should report synchronous custom constraint failures for each array item in validateSync', () => {
    @ValidatorConstraint({ name: 'customContainsHelloConstraint', async: false })
    class CustomContainsHelloConstraint implements ValidatorConstraintInterface {
      validate(value: any): boolean {
        return !Array.isArray(value) && String(value).includes('hello');
      }
    }

    class MyClass {
      @Validate(CustomContainsHelloConstraint, {
        each: true,
      })
      someProperty: string[];
    }

    const model = new MyClass();
    model.someProperty = ['hello', 'helo world'];
    const errors = validator.validateSync(model);
    expect(errors.length).toEqual(1);
    expect(errors[0].constraints).toEqual({ customContainsHelloConstraint: '' });
    expect(errors[0].property).toEqual('someProperty');
  });
});
