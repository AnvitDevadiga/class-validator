import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

class Sample {
  @IsString()
  public name: string;

  constructor(name: any) {
    this.name = name;
  }
}

describe('ValidationExecutor mutant m2456', () => {
  it('should not set value on property error when validationError.value is false', async () => {
    const errors = await validator.validate(new Sample(42), {
      validationError: { value: false },
    });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toEqual('name');
    expect(errors[0].value).toBeUndefined();
  });

  it('should set value on property error when validationError.value is true', async () => {
    const errors = await validator.validate(new Sample(42), {
      validationError: { value: true },
    });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toEqual('name');
    expect(errors[0].value).toEqual(42);
  });
});
