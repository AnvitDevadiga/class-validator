import { ValidatorConstraint } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('ValidatorConstraint async flag', () => {
  it('should register the constraint as asynchronous when async is true', () => {
    @ValidatorConstraint({ name: 'asyncFlagConstraint', async: true })
    class AsyncFlagConstraint {}

    const constraints = getMetadataStorage().getTargetValidatorConstraints(AsyncFlagConstraint);
    expect(constraints.length).toEqual(1);
    expect(constraints[0].name).toEqual('asyncFlagConstraint');
    expect(constraints[0].async).toEqual(true);
  });
});
