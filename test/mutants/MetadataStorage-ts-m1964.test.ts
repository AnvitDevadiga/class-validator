import { MetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  it('should not report validation metadata for a schema without properties and report it for a schema with properties', () => {
    const emptyStorage = new MetadataStorage();
    emptyStorage.addValidationSchema({ name: 'empty', properties: {} });
    expect(emptyStorage.hasValidationMetaData).toBe(false);

    const storage = new MetadataStorage();
    storage.addValidationSchema({
      name: 'article',
      properties: {
        title: [{ type: 'isString' }, { type: 'minLength', constraints: [3] }],
      },
    });
    expect(storage.hasValidationMetaData).toBe(true);
  });
});
