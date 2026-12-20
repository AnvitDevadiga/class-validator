import { MetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  class Sample {
    field: any;
  }

  class SampleConstraint {}

  it('should append a second constraint metadata to the existing list for the same target', () => {
    const storage = new MetadataStorage();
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
