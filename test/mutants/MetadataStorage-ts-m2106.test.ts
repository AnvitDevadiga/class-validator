import { Equals } from '../../src/decorator/common/Equals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class SameTypeParentTarget {
  @Equals('a')
  prop: any;
}

class SameTypeChildTarget extends SameTypeParentTarget {
  @Equals('b')
  prop: any;
}

describe('MetadataStorage inherited metadatas same types', () => {
  it('should drop an inherited metadata when the original has the same property name and type', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(SameTypeChildTarget, '', false, false, []);
    const propMetadatas = metadatas.filter(metadata => metadata.propertyName === 'prop');
    expect(propMetadatas.length).toEqual(1);
    expect(propMetadatas[0].target).toBe(SameTypeChildTarget);
    expect(propMetadatas[0].constraints).toEqual(['b']);
  });
});
