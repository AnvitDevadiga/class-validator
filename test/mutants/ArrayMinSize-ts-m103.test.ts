import { ArrayMinSize } from '../../src/decorator/array/ArrayMinSize';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class ArrayMinSizeTarget {
  @ArrayMinSize(2)
  prop: any;
}

type ArrayMinSizeValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('ArrayMinSize validator', () => {
  const getValidator = (): ArrayMinSizeValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(ArrayMinSizeTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => ArrayMinSizeValidator;
    return new constraintCls();
  };

  it('should return false without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(['a', 'b'], undefined)).not.toThrow();
    expect(getValidator().validate(['a', 'b'], undefined)).toBe(false);
  });

  it('should check the length against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(['a', 'b'], { constraints: [2] })).toBe(true);
    expect(validator.validate(['a'], { constraints: [2] })).toBe(false);
  });
});
