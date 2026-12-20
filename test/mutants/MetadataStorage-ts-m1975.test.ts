import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  class Sample {
    field: any;
  }

  class SampleConstraint {}

  it('should keep every constraint metadata added for the same target', () => {
    const storage = getMetadataStorage();
    storage.addConstraintMetadata({
      target: Sample,
      name: 'first',
      async: false,
      constraintCls: SampleConstraint,
    } as any);
    storage.addConstraintMetadata({
      target: Sample,
      name: 'second',
      async: false,
      constraintCls: SampleConstraint,
    } as any);

    const names = storage.getTargetValidatorConstraints(Sample).map(constraint => constraint.name);

    expect(names).toEqual(['first', 'second']);
  });
});
