import { IsNotEmpty } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor skipMissingProperties', () => {
  class MissingTarget {
    @IsNotEmpty()
    title: string;
  }

  it('should skip validation of a null property when skipMissingProperties is true', () => {
    const model = new MissingTarget();
    model.title = null;

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should skip validation of an undefined property when skipMissingProperties is true', () => {
    const model = new MissingTarget();

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });
});
