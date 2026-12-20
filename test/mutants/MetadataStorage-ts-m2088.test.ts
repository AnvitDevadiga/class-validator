import { IsString } from '../../src/decorator/typechecker/IsString';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class GroupedParent {
  @IsString({ groups: ['create'] })
  name: string;
}

class GroupedChild extends GroupedParent {}

describe('MetadataStorage inherited group filtering', () => {
  it('should include inherited metadata whose groups match the requested groups', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(GroupedChild, '', false, false, ['create']);
    const names = metadatas.filter(m => m.propertyName === 'name');
    expect(names).toHaveLength(1);
    expect(names[0].target).toBe(GroupedParent);
    expect(names[0].groups).toEqual(['create']);
  });

  it('should exclude inherited metadata whose groups do not match the requested groups', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(GroupedChild, '', false, false, ['update']);
    expect(metadatas.filter(m => m.propertyName === 'name')).toHaveLength(0);
  });
});
