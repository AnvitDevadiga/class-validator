import { IsString, ValidateNested } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class NestedChild {
  @IsString()
  value: string;
}

describe('ValidationExecutor nested validation metadata handling', () => {
  const validator = new Validator();

  it('should not call validateIf of a nested validation metadata when the nested value is valid', async () => {
    const validateIf = jest.fn(() => true);

    class NestedParent {
      @ValidateNested({ validateIf })
      child: NestedChild;
    }

    const parent = new NestedParent();
    const child = new NestedChild();
    child.value = 'ok';
    parent.child = child;

    const errors = await validator.validate(parent);
    expect(errors).toHaveLength(0);
    expect(validateIf).toHaveBeenCalledTimes(0);
  });
});
