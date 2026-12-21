import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage constraint metadata accumulation', () => {
  class AccumulatedTarget {
    field: any;
  }

  class AccumulatedConstraint {}

  it('should append each new constraint metadata to the list of the same target', () => {
    const storage = getMetadataStorage();
    ['one', 'two', 'three'].forEach(name => {
      storage.addConstraintMetadata({
        target: AccumulatedTarget,
        name,
        async: false,
        constraintCls: AccumulatedConstraint,
      } as any);
    });

    const names = storage.getTargetValidatorConstraints(AccumulatedTarget).map(constraint => constraint.name);

    expect(names).toEqual(['one', 'two', 'three']);
  });
});
