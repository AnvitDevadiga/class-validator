import { Equals } from '../../src/decorator/common/Equals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class InheritedGroupParentTarget {
  @Equals('a', { groups: ['a'] })
  prop: any;
}

class InheritedGroupChildTarget extends InheritedGroupParentTarget {}

describe('MetadataStorage inherited metadatas group matching', () => {
  it('should keep an inherited metadata whose groups match the requested groups', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(InheritedGroupChildTarget, '', false, false, [
      'a',
    ]);
    const propMetadatas = metadatas.filter(metadata => metadata.propertyName === 'prop');
    expect(propMetadatas.length).toEqual(1);
    expect(propMetadatas[0].target).toBe(InheritedGroupParentTarget);
    expect(propMetadatas[0].groups).toEqual(['a']);
  });
});
