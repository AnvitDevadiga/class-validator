import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class SkipNullEarlyReturnTarget {
  @IsString()
  name: string | null = null;
}

describe('ValidationExecutor skipNullProperties early return', () => {
  it('returns no errors for a null property without running further validations when skipNullProperties is true', () => {
    const validator = new Validator();
    const errors = validator.validateSync(new SkipNullEarlyReturnTarget(), { skipNullProperties: true });
    expect(errors).toHaveLength(0);
  });
});
