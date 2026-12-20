import { validate, IsString } from '../../src';

class SkipMissingSample {
  @IsString()
  name?: string;
}

describe('ValidationExecutor skipMissingProperties', () => {
  it('skips validators for a missing property when skipMissingProperties is true', async () => {
    const sample = new SkipMissingSample();

    const errors = await validate(sample, { skipMissingProperties: true });

    expect(errors).toHaveLength(0);
  });

  it('still reports an invalid present value when skipMissingProperties is true', async () => {
    const sample = new SkipMissingSample();
    (sample as any).name = 123;

    const errors = await validate(sample, { skipMissingProperties: true });

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
