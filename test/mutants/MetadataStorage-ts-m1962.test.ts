import { MetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  it('should store validation metadata from a schema so that it is reported as present', () => {
    const storage = new MetadataStorage();

    expect(storage.hasValidationMetaData).toBe(false);

    storage.addValidationSchema({
      name: 'article',
      properties: {
        title: [{ type: 'isString' }, { type: 'minLength', constraints: [3] }],
      },
    });

    expect(storage.hasValidationMetaData).toBe(true);
  });
});
