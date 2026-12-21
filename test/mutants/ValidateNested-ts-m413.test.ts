import { ValidateNested } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('ValidateNested', () => {
  it('should prefix the default message with "each value in " when each is true', () => {
    class MyClass {
      @ValidateNested({ each: true })
      items: unknown[] = ['not an object'];
    }

    const validator = new Validator();
    const model = new MyClass();
    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].children[0].constraints).toEqual({
        nestedValidation: 'each value in nested property items must be either object or array',
      });
    });
  });
});
