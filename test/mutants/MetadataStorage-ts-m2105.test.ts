import { Equals } from '../../src/decorator/common/Equals';
import { IsDefined } from '../../src/decorator/common/IsDefined';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class DifferentTypeParentTarget {
  @Equals('a')
  prop: any;
}

class DifferentTypeChildTarget extends DifferentTypeParentTarget {
  @IsDefined()
  prop: any;
}

describe('MetadataStorage inherited metadatas different types', () => {
  it('should keep an inherited metadata when the original has the same property name but a different type', () => {
    const metadatas = getMetadataStorage().getTargetValidationMetadatas(DifferentTypeChildTarget, '', false, false, []);
    const propMetadatas = metadatas.filter(metadata => metadata.propertyName === 'prop');
    expect(propMetadatas.length).toEqual(2);
    expect(propMetadatas[0].target).toBe(DifferentTypeChildTarget);
    expect(propMetadatas[0].type).not.toEqual(propMetadatas[1].type);
    expect(propMetadatas[1].target).toBe(DifferentTypeParentTarget);
    expect(propMetadatas[1].constraints).toEqual(['a']);
  });
});
