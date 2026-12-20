import { Validator } from '../../src/validation/Validator';

describe('Validator schema validation options', () => {
  const validator = new Validator();

  it('should apply validator options passed alongside a schema name', async () => {
    const errors = await validator.validate('unregisteredSchema', { name: 'x' }, { forbidUnknownValues: false });
    expect(errors).toEqual([]);
  });

  it('should forbid unknown values when schema validator options do not disable it', async () => {
    const errors = await validator.validate('unregisteredSchema', { name: 'x' }, {});
    expect(errors.length).toBe(1);
    expect(errors[0].constraints).toHaveProperty('unknownValue');
  });
});
