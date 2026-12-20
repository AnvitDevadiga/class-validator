import { MetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  it('should report validation metadata only after a schema has been added', () => {
    const storage = new MetadataStorage();

    expect(storage.hasValidationMetaData).toBe(false);

    storage.addValidationSchema({
      name: 'user',
      properties: {
        title: [{ type: 'isString' }],
      },
    });

    expect(storage.hasValidationMetaData).toBe(true);
  });
});
