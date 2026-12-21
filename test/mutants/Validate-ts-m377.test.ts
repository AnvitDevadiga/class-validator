import { ValidatorConstraint } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('ValidatorConstraint name fallback', () => {
  it('should use the class name when the decorator is called without options', () => {
    @ValidatorConstraint()
    class FallbackNameConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(FallbackNameConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('FallbackNameConstraint');
  });

  it('should use the class name when options are given without a name', () => {
    @ValidatorConstraint({ async: true })
    class AsyncFallbackNameConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(AsyncFallbackNameConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('AsyncFallbackNameConstraint');
  });
});
