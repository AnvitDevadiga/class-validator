import { ValidateBy } from '../../src/decorator/common/ValidateBy';
import { Validator } from '../../src/validation/Validator';

const DEFAULT_MESSAGE = 'custom default message';

class DismissMessageTarget {
  @ValidateBy({
    name: 'alwaysFails',
    validator: {
      validate: (): boolean => false,
      defaultMessage: (): string => DEFAULT_MESSAGE,
    },
  })
  prop: any;
}

describe('ValidationExecutor default messages', () => {
  it('should use the default message of a custom validator when default messages are not dismissed', async () => {
    const validator = new Validator();
    const object = new DismissMessageTarget();
    object.prop = 'value';

    const errors = await validator.validate(object, {});
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({ alwaysFails: DEFAULT_MESSAGE });
  });

  it('should not use the default message of a custom validator when dismissDefaultMessages is set', async () => {
    const validator = new Validator();
    const object = new DismissMessageTarget();
    object.prop = 'value';

    const errors = await validator.validate(object, { dismissDefaultMessages: true });
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({ alwaysFails: '' });
  });
});
