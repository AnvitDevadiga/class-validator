import { IsString } from '../../src';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor skipMissingProperties null or undefined', () => {
  class MissingStringTarget {
    @IsString()
    name: string;
  }

  it('should skip a null property with a failing validator when skipMissingProperties is true', () => {
    const model = new MissingStringTarget();
    model.name = null;

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should skip an undefined property with a failing validator when skipMissingProperties is true', () => {
    const model = new MissingStringTarget();

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should still report a present non-string value when skipMissingProperties is true', () => {
    const model = new MissingStringTarget();
    model.name = 42 as any;

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].property).toEqual('name');
      expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
    });
  });
});
