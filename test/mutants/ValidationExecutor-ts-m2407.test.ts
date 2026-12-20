import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class SkipNullTarget {
  @IsString()
  name: string | null = null;
}

describe('ValidationExecutor null handling', () => {
  it('should skip a null property when skipNullProperties is true', async () => {
    const validator = new Validator();
    const errors = await validator.validate(new SkipNullTarget(), { skipNullProperties: true });
    expect(errors).toHaveLength(0);
  });
});
