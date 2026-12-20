import { Validator } from '../../src/validation/Validator';
import { IsString } from '../../src/decorator/decorators';

class SkipUndefinedOnlyModel {
  @IsString()
  name: any;
}

describe('ValidationExecutor skipUndefinedProperties early return', () => {
  const validator = new Validator();

  it('reports an error for a defined invalid value when skipUndefinedProperties is set', () => {
    const model = new SkipUndefinedOnlyModel();
    model.name = 123;

    const errors = validator.validateSync(model, { skipUndefinedProperties: true });

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });

  it('skips validation of an undefined property when skipUndefinedProperties is set', () => {
    const model = new SkipUndefinedOnlyModel();
    model.name = undefined;

    const errors = validator.validateSync(model, { skipUndefinedProperties: true });

    expect(errors.length).toBe(0);
  });

  it('validates an undefined property when skipUndefinedProperties is not set', () => {
    const model = new SkipUndefinedOnlyModel();
    model.name = undefined;

    const errors = validator.validateSync(model, {});

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
  });
});
