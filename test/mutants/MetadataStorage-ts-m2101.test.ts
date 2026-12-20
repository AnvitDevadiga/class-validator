import { Equals } from '../../src/decorator/common/Equals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class DuplicateTypeParentTarget {
  @Equals('a')
  prop: any;
}

class DuplicateTypeChildTarget extends DuplicateTypeParentTarget {
  @Equals('a')
  prop: any;
}

describe('MetadataStorage inherited metadatas type duplicates', () => {
  it('should drop an inherited metadata when the original has the same property name and type', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(DuplicateTypeChildTarget, '', false, false, []);
    const propMetadatas = metadatas.filter(metadata => metadata.propertyName === 'prop');
    expect(propMetadatas.length).toEqual(1);
    expect(propMetadatas[0].target).toBe(DuplicateTypeChildTarget);
    expect(propMetadatas[0].constraints).toEqual(['a']);
  });
});
