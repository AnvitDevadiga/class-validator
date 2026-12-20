import { IsString } from '../../src';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor skipMissingProperties flag on missing values', () => {
  class MissingTitleTarget {
    @IsString()
    title: string;
  }

  it('should skip an undefined property and report no errors when skipMissingProperties is true', () => {
    const model = new MissingTitleTarget();

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should skip a null property and report no errors when skipMissingProperties is true', () => {
    const model = new MissingTitleTarget();
    model.title = null;

    return validator.validate(model, { skipMissingProperties: true }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });
});
