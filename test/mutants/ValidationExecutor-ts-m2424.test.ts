import { ValidateBy } from '../../src';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor skipMissingProperties stops custom validations on missing values', () => {
  class MissingCustomTarget {
    @ValidateBy(
      {
        name: 'alwaysFails',
        validator: {
          validate: (): boolean => false,
        },
      },
      { message: 'title is invalid' }
    )
    title: string;
  }

  it('should skip custom validations for an undefined property when skipMissingProperties is true', () => {
    const model = new MissingCustomTarget();

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should skip custom validations for a null property when skipMissingProperties is true', () => {
    const model = new MissingCustomTarget();
    model.title = null;

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should run custom validations for an undefined property when skipMissingProperties is not set', () => {
    const model = new MissingCustomTarget();

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].property).toEqual('title');
      expect(errors[0].constraints).toEqual({ alwaysFails: 'title is invalid' });
    });
  });
});
