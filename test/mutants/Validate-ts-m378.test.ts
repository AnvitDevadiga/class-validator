import { ValidatorConstraint } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('ValidatorConstraint name fallback', () => {
  it('should keep the class name as is when the decorator is called without options', () => {
    @ValidatorConstraint()
    class KeptNameConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(KeptNameConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('KeptNameConstraint');
  });
});
