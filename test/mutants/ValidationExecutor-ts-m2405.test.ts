import { Validator } from '../../src/validation/Validator';
import { IsString } from '../../src/decorator/decorators';

class SkipNullModel {
  @IsString()
  name: any;
}

describe('ValidationExecutor skipNullProperties only skips null values', () => {
  const validator = new Validator();

  it('skips a null property when skipNullProperties is set', () => {
    const model = new SkipNullModel();
    model.name = null;

    const errors = validator.validateSync(model, { skipNullProperties: true });

    expect(errors.length).toBe(0);
  });

  it('still validates a non-null invalid property when skipNullProperties is set', () => {
    const model = new SkipNullModel();
    model.name = 123;

    const errors = validator.validateSync(model, { skipNullProperties: true });

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
