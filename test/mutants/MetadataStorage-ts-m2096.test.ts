import { Equals } from '../../src/decorator/common/Equals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class DuplicateParentTarget {
  @Equals('a')
  prop: any;
}

class DuplicateChildTarget extends DuplicateParentTarget {
  @Equals('b')
  prop: any;
}

describe('MetadataStorage inherited metadatas duplicates', () => {
  it('should keep only the original metadata when a subclass redeclares an inherited property', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(DuplicateChildTarget, '', false, false, []);
    expect(metadatas.length).toEqual(1);
    expect(metadatas[0].propertyName).toEqual('prop');
    expect(metadatas[0].target).toBe(DuplicateChildTarget);
    expect(metadatas[0].constraints).toEqual(['b']);
  });
});
