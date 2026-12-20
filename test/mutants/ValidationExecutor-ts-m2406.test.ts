import { Validator } from '../../src/validation/Validator';
import { IsString } from '../../src/decorator/decorators';

class NullNotSkippedModel {
  @IsString()
  name: any;
}

describe('ValidationExecutor null value without skipNullProperties', () => {
  const validator = new Validator();

  it('reports a null property when skipNullProperties is not set', () => {
    const model = new NullNotSkippedModel();
    model.name = null;

    const errors = validator.validateSync(model);

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].value).toBe(null);
    expect(Object.keys(errors[0].constraints!)).toEqual(['isString']);
  });

  it('reports a null property when skipNullProperties is false', () => {
    const model = new NullNotSkippedModel();
    model.name = null;

    const errors = validator.validateSync(model, { skipNullProperties: false });

    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
  });
});
