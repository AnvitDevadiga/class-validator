import { Equals } from '../../src/decorator/common/Equals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class AlwaysParentTarget {
  @Equals('a', { always: true, groups: ['x'] })
  prop: any;
}

class AlwaysChildTarget extends AlwaysParentTarget {}

describe('MetadataStorage inherited metadatas', () => {
  it('should include inherited metadatas with always option even when their groups do not match', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(AlwaysChildTarget, '', false, false, ['other']);
    expect(metadatas.map(metadata => metadata.propertyName)).toEqual(['prop']);
    expect(metadatas[0].target).toBe(AlwaysParentTarget);
  });
});
