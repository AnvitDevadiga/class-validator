import { Validator } from '../../src/validation/Validator';

class UndecoratedTarget {
  prop: any;
}

describe('ValidationExecutor unknown value target option', () => {
  const validator = new Validator();

  it('should set target on an unknown value error when validationError.target is undefined', async () => {
    const target = new UndecoratedTarget();

    const errors = await validator.validate(target, {
      forbidUnknownValues: true,
      validationError: { target: undefined },
    });
    expect(errors).toHaveLength(1);
    expect(errors[0].target).toBe(target);
    expect(errors[0].property).toBeUndefined();
    expect(errors[0].value).toBeUndefined();
    expect(errors[0].constraints).toEqual({ unknownValue: 'an unknown value was passed to the validate function' });
  });
});
