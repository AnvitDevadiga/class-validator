import { MetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage', () => {
  it('should report no validation metadata when the storage is empty', () => {
    const storage = new MetadataStorage();

    expect(storage.hasValidationMetaData).toBe(false);
  });
});
