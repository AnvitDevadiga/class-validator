import { ValidateBy } from '../../src/decorator/common/ValidateBy';
import { Validator } from '../../src/validation/Validator';

const DEFAULT_MESSAGE = 'custom default message';

class DismissDefaultMessageTarget {
  @ValidateBy({
    name: 'alwaysFailsWithDefault',
    validator: {
      validate: (): boolean => false,
      defaultMessage: (): string => DEFAULT_MESSAGE,
    },
  })
  prop: any;
}

describe('ValidationExecutor dismissDefaultMessages option', () => {
  it('should dismiss the default message of a custom validator when dismissDefaultMessages is true', async () => {
    const validator = new Validator();
    const object = new DismissDefaultMessageTarget();
    object.prop = 'value';

    const errors = await validator.validate(object, { dismissDefaultMessages: true });
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({ alwaysFailsWithDefault: '' });
  });

  it('should keep the default message of a custom validator when dismissDefaultMessages is false', async () => {
    const validator = new Validator();
    const object = new DismissDefaultMessageTarget();
    object.prop = 'value';

    const errors = await validator.validate(object, { dismissDefaultMessages: false });
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({ alwaysFailsWithDefault: DEFAULT_MESSAGE });
  });
});
