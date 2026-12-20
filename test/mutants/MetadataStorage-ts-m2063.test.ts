import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  class Parent {
    field: any;
  }

  class Child extends Parent {}

  it('should not return inherited metadata whose target is a schema name', () => {
    const storage = getMetadataStorage();
    const metadata = {
      target: Parent,
      propertyName: 'schemaField',
      type: 'isString',
      groups: [],
    } as any;
    storage.addValidationMetadata(metadata);
    metadata.target = 'SchemaForInheritanceCheck';

    const result = storage.getTargetValidationMetadatas(Child, '', false, false);

    expect(result).toEqual([]);
  });
});
