import { Validator } from '../../src/validation/Validator';
import { IsString } from '../../src/decorator/decorators';

class SkipNullOnlyModel {
  @IsString()
  name: any;
}

describe('ValidationExecutor skipNullProperties early return', () => {
  const validator = new Validator();

  it('skips validation of a null property when skipNullProperties is set', () => {
    const model = new SkipNullOnlyModel();
    model.name = null;

    const errors = validator.validateSync(model, { skipNullProperties: true });

    expect(errors.length).toBe(0);
  });

  it('validates a null property when skipNullProperties is not set', () => {
    const model = new SkipNullOnlyModel();
    model.name = null;

    const errors = validator.validateSync(model, {});

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
