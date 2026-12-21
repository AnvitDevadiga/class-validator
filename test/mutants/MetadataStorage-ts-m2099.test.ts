import { IsString } from '../../src/decorator/typechecker/IsString';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class InheritedParent {
  @IsString()
  title: string;
}

class InheritedChild extends InheritedParent {
  @IsString()
  title: string;
}

describe('MetadataStorage inherited metadata', () => {
  it('should drop an inherited metadata that duplicates the child own metadata', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(InheritedChild, '', false, false);
    const titles = metadatas.filter(m => m.propertyName === 'title');
    expect(titles).toHaveLength(1);
    expect(titles[0].target).toBe(InheritedChild);
  });
});
