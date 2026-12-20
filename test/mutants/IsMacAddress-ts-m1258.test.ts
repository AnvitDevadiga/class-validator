import { IsMACAddress } from '../../src/decorator/string/IsMacAddress';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('IsMACAddress constraints', () => {
  it('should pass the given options as the constraint of the validation metadata', () => {
    class MyClass {
      @IsMACAddress({ no_colons: true })
      someProperty: string;
    }

    const metadatas = getMetadataStorage().getTargetValidationMetadatas(MyClass, undefined, true, false);
    const metadata = metadatas.find(m => m.propertyName === 'someProperty');
    expect(metadata).toBeDefined();
    expect(metadata.constraints).toEqual([{ no_colons: true }]);
  });
});
