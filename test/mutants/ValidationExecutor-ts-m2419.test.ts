import { IsString } from '../../src';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor skipMissingProperties with missing values', () => {
  class MissingNameTarget {
    @IsString()
    name: string;
  }

  it('should skip an undefined property when skipMissingProperties is true', () => {
    const model = new MissingNameTarget();

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should skip a null property when skipMissingProperties is true', () => {
    const model = new MissingNameTarget();
    model.name = null;

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should report an undefined property when skipMissingProperties is not set', () => {
    const model = new MissingNameTarget();

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].property).toEqual('name');
      expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
    });
  });
});
