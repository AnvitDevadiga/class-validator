import { ArrayMaxSize } from '../../src/decorator/array/ArrayMaxSize';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class ArrayMaxSizeTarget {
  @ArrayMaxSize(2)
  prop: any;
}

type ArrayMaxSizeValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('ArrayMaxSize validator', () => {
  const getValidator = (): ArrayMaxSizeValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(ArrayMaxSizeTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => ArrayMaxSizeValidator;
    return new constraintCls();
  };

  it('should return false without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(['a'], undefined)).not.toThrow();
    expect(getValidator().validate(['a'], undefined)).toBe(false);
  });

  it('should check the length against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(['a', 'b'], { constraints: [2] })).toBe(true);
    expect(validator.validate(['a', 'b', 'c'], { constraints: [2] })).toBe(false);
  });
});
