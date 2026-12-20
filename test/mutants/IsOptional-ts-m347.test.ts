import { IsOptional, IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('IsOptional validator', () => {
  it('should skip the other validators when the value is null', async () => {
    class MyClass {
      @IsOptional()
      @IsString()
      name: string | null = null;
    }

    const model = new MyClass();
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(0);
  });
});
