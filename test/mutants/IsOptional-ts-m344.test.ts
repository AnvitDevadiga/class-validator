import { IsOptional, Equals } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('IsOptional validator', () => {
  it('should skip the other validators when the value is null or undefined', async () => {
    class MyClass {
      @IsOptional()
      @Equals('test')
      title: string | null | undefined;
    }

    const nullModel = new MyClass();
    nullModel.title = null;
    const nullErrors = await validator.validate(nullModel);
    expect(nullErrors.length).toEqual(0);

    const undefinedModel = new MyClass();
    undefinedModel.title = undefined;
    const undefinedErrors = await validator.validate(undefinedModel);
    expect(undefinedErrors.length).toEqual(0);
  });

  it('should run the other validators when the value is supplied', async () => {
    class MyClass {
      @IsOptional()
      @Equals('test')
      title: string = 'bad_value';
    }

    const model = new MyClass();
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(1);
    expect(errors[0].property).toEqual('title');
    expect(errors[0].constraints).toEqual({ equals: 'title must be equal to test' });
  });
});
