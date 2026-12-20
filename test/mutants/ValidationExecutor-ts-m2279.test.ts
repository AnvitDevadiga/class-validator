import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor mutant m2279', () => {
  it('should set target on unknown value error when validationError is an object without target', function () {
    const anonymousObject = { badKey: 'This should not pass.' };

    return validator.validate(anonymousObject, { forbidUnknownValues: true, validationError: {} }).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].target).toEqual(anonymousObject);
      expect(errors[0].property).toEqual(undefined);
    });
  });
});
