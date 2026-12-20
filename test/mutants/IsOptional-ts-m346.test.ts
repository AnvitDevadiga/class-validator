import { IsOptional, Equals } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('IsOptional validator', () => {
  it('should ignore a null value and skip the other validators', async () => {
    class MyClass {
      @IsOptional()
      @Equals('test')
      title: string | null = null;
    }

    const model = new MyClass();
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(0);
  });

  it('should ignore an undefined value and skip the other validators', async () => {
    class MyClass {
      @IsOptional()
      @Equals('test')
      title: string | undefined = undefined;
    }

    const model = new MyClass();
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(0);
  });
});
