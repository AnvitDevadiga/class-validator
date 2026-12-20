import { ValidatorConstraint } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('ValidatorConstraint without options', () => {
  it('should register the constraint under the class name when called with no options', () => {
    const decorate = ValidatorConstraint();
    class UndefinedOptionsConstraint {}

    expect(() => decorate(UndefinedOptionsConstraint)).not.toThrow();

    const constraints = getMetadataStorage().getTargetValidatorConstraints(UndefinedOptionsConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('UndefinedOptionsConstraint');
  });
});
