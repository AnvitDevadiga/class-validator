import { IsString, validate } from '../../src/index';

class SkipUndefinedModel {
  @IsString()
  name: string;
}

describe('ValidationExecutor skipUndefinedProperties', () => {
  it('should skip validation of an undefined property when skipUndefinedProperties is true', async () => {
    const model = new SkipUndefinedModel();
    const errors = await validate(model, { skipUndefinedProperties: true });
    expect(errors.length).toBe(0);
  });

  it('should report an error for an undefined property when skipUndefinedProperties is not set', async () => {
    const model = new SkipUndefinedModel();
    const errors = await validate(model);
    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
