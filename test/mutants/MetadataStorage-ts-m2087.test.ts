import { IsNotEmpty } from '../../src/decorator/common/IsNotEmpty';
import { IsString } from '../../src/decorator/typechecker/IsString';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class InheritedGroupsBase {
  @IsString()
  withoutGroups: string;

  @IsNotEmpty({ groups: ['admin'] })
  withGroups: string;
}

class InheritedGroupsChild extends InheritedGroupsBase {}

describe('MetadataStorage.getTargetValidationMetadatas with groups', () => {
  it('should exclude inherited metadata without groups when filtering by groups', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(InheritedGroupsChild, '', false, false, [
      'admin',
    ]);
    expect(metadatas.map(m => m.propertyName)).toEqual(['withGroups']);
  });

  it('should include inherited metadata whose groups match the filter', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(InheritedGroupsChild, '', false, false, [
      'user',
      'admin',
    ]);
    expect(metadatas.map(m => m.propertyName)).toEqual(['withGroups']);
  });
});
