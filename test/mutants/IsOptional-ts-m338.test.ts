import { IsOptional } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';
import { ValidationTypes } from '../../src/validation/ValidationTypes';

describe('IsOptional metadata', () => {
  it('should register a conditional validation metadata named isOptional', () => {
    class MyClass {
      @IsOptional()
      title: string;
    }

    const metadatas = getMetadataStorage().getTargetValidationMetadatas(MyClass, undefined, true, false);
    const metadata = metadatas.find(m => m.type === ValidationTypes.CONDITIONAL_VALIDATION);
    expect(metadata).toBeDefined();
    expect(metadata.name).toEqual('isOptional');
    expect(metadata.propertyName).toEqual('title');
  });
});
