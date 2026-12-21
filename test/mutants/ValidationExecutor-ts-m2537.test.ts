import { Validate, ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor async validation results combined with every', () => {
  const validator = new Validator();

  it('should not add an error when every async custom constraint resolves to true', async () => {
    @ValidatorConstraint({ name: 'asyncAlwaysTrueForEvery', async: true })
    class AsyncAlwaysTrueForEveryConstraint implements ValidatorConstraintInterface {
      validate(): Promise<boolean> {
        return Promise.resolve(true);
      }
    }

    class MyClass {
      @Validate(AsyncAlwaysTrueForEveryConstraint, { each: true })
      someProperty: string[] = ['first', 'second'];
    }

    const model = new MyClass();
    const errors = await validator.validate(model);

    expect(errors).toHaveLength(0);
  });

  it('should add a constraint error when an async custom constraint resolves to false', async () => {
    @ValidatorConstraint({ name: 'asyncAlwaysFalseForEvery', async: true })
    class AsyncAlwaysFalseForEveryConstraint implements ValidatorConstraintInterface {
      validate(): Promise<boolean> {
        return Promise.resolve(false);
      }
    }

    class MyClass {
      @Validate(AsyncAlwaysFalseForEveryConstraint)
      someProperty: string = 'anything';
    }

    const model = new MyClass();
    const errors = await validator.validate(model);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toEqual('someProperty');
    expect(Object.keys(errors[0].constraints)).toEqual(['asyncAlwaysFalseForEvery']);
  });
});
