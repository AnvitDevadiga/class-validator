import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class SkipNullPropertiesTarget {
  @IsString()
  name: string | null = null;
}

describe('ValidationExecutor skipNullProperties', () => {
  it('should not report errors for a null property when skipNullProperties is true', async () => {
    const validator = new Validator();
    const errors = await validator.validate(new SkipNullPropertiesTarget(), { skipNullProperties: true });
    expect(errors).toHaveLength(0);
  });
});
