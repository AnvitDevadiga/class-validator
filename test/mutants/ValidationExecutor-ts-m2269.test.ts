import { Validator } from '../../src/validation/Validator';

class UndecoratedTarget {
  prop: any;
}

describe('ValidationExecutor unknown value target option', () => {
  const validator = new Validator();

  it('should not set target on an unknown value error when validationError.target is false', async () => {
    const target = new UndecoratedTarget();

    const errors = await validator.validate(target, {
      forbidUnknownValues: true,
      validationError: { target: false },
    });
    expect(errors).toHaveLength(1);
    expect(errors[0].target).toBeUndefined();
    expect(errors[0].property).toBeUndefined();
    expect(errors[0].constraints).toEqual({ unknownValue: 'an unknown value was passed to the validate function' });
  });
});
