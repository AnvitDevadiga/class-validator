import { ValidatorConstraint } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('ValidatorConstraint name fallback', () => {
  it('should use the class name when the decorator is called without options', () => {
    @ValidatorConstraint()
    class NoOptionsNameConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(NoOptionsNameConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('NoOptionsNameConstraint');
  });

  it('should use the class name when options are given without a name', () => {
    @ValidatorConstraint({ async: false })
    class OptionsWithoutNameConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(OptionsWithoutNameConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('OptionsWithoutNameConstraint');
  });
});
