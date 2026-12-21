import { Validator } from '../../src/validation/Validator';
import { IsNotEmpty } from '../../src/decorator/decorators';

const validator = new Validator();

class ValidatorOptionsTarget {
  @IsNotEmpty()
  name: string;
}

describe('Validator validateSync options with an object target', () => {
  it('should apply validator options passed alongside the object', () => {
    const target = new ValidatorOptionsTarget();

    expect(validator.validateSync(target, { skipMissingProperties: true })).toHaveLength(0);
    expect(validator.validateSync(target)).toHaveLength(1);
  });
});
