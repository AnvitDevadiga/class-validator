import { Validator } from '../../src/validation/Validator';
import { IsString } from '../../src/decorator/decorators';

class SkipNullOnlyModel {
  @IsString()
  name: any;
}

describe('ValidationExecutor skipNullProperties does not skip non-null values', () => {
  const validator = new Validator();

  it('still validates a non-null invalid property when skipNullProperties is set', () => {
    const model = new SkipNullOnlyModel();
    model.name = 123;

    const errors = validator.validateSync(model, { skipNullProperties: true });

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
