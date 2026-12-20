import { ValidateNested } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class NestedContextTarget {
  @ValidateNested({ context: { severity: 'high' } })
  age: number;
}

describe('ValidationExecutor nested metadata contexts', () => {
  const validator = new Validator();

  it('should map the context of a failing nested validation onto its validation error', () => {
    const object = new NestedContextTarget();
    object.age = 1;

    const errors = validator.validateSync(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('age');
    expect(errors[0].constraints).toEqual({
      nestedValidation: 'nested property age must be either object or array',
    });
    expect(errors[0].contexts).toEqual({ nestedValidation: { severity: 'high' } });
  });
});
