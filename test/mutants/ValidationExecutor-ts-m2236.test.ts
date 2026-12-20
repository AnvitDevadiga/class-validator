import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor', () => {
  it('should not throw when no validator options are given and no metadata is registered', () => {
    const validator = new Validator();

    const errors = validator.validateSync({});
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      unknownValue: 'an unknown value was passed to the validate function',
    });
  });
});
