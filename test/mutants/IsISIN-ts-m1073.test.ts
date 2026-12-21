import { IsISIN } from '../../src/decorator/string/IsISIN';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsISINNameTarget {
  @IsISIN()
  prop: any;
}

describe('IsISIN constraint name', () => {
  it('should register the constraint under the name isIsin', () => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsISINNameTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraints = getMetadataStorage().getTargetValidatorConstraints(metadata.constraintCls);
    expect(constraints[0].name).toBe('isIsin');
  });
});
