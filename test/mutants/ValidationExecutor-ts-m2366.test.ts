import { IsString } from '../../src/decorator/typechecker/IsString';
import { ValidateNested } from '../../src/decorator/common/ValidateNested';
import { Validator } from '../../src/validation/Validator';

class NestedChild {
  @IsString()
  name: string;
}

describe('ValidationExecutor nested validation with validateIf', () => {
  it('should not call validateIf of a nested validation metadata while performing custom validations', () => {
    const validateIf = jest.fn(() => true);

    class NestedParent {
      @ValidateNested({ validateIf })
      child: NestedChild;
    }

    const parent = new NestedParent();
    parent.child = new NestedChild();
    parent.child.name = 'Ann';

    const errors = new Validator().validateSync(parent);

    expect(errors.length).toBe(0);
    expect(validateIf).toHaveBeenCalledTimes(0);
  });
});
