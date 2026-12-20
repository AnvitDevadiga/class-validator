import { validateSync, IsString } from '../../src';

class SkipUndefinedModel {
  @IsString()
  name: string;
}

describe('ValidationExecutor skipUndefinedProperties', () => {
  it('should skip validation of an undefined property when skipUndefinedProperties is true', () => {
    const model = new SkipUndefinedModel();
    expect(validateSync(model, { skipUndefinedProperties: true })).toHaveLength(0);
  });

  it('should still report an undefined property when skipUndefinedProperties is not set', () => {
    const model = new SkipUndefinedModel();
    const errors = validateSync(model);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
