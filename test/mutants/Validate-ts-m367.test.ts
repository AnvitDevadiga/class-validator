import { ValidatorConstraint } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('ValidatorConstraint async flag', () => {
  it('should register the constraint as synchronous when no options are given', () => {
    @ValidatorConstraint()
    class NoOptionsConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(NoOptionsConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].async).toEqual(false);
  });

  it('should register the constraint as synchronous when options omit async', () => {
    @ValidatorConstraint({ name: 'omitsAsync' })
    class OmitsAsyncConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(OmitsAsyncConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('omitsAsync');
    expect(constraints[0].async).toEqual(false);
  });

  it('should register the constraint as asynchronous when async is true', () => {
    @ValidatorConstraint({ name: 'asyncConstraint', async: true })
    class AsyncConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(AsyncConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].async).toEqual(true);
  });
});
