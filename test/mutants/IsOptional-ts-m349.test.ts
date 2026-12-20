import { IsOptional, IsString, Equals } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('IsOptional validator', () => {
  it('should skip IsString and Equals when the value is undefined and report no errors', async () => {
    class MyClass {
      @IsOptional()
      @IsString()
      @Equals('test')
      title?: string;
    }

    const model = new MyClass();
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(0);
  });

  it('should skip the other validators when the value is null and report no errors', async () => {
    class MyClass {
      @IsOptional()
      @IsString()
      title: string | null = null;
    }

    const model = new MyClass();
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(0);
  });
});
