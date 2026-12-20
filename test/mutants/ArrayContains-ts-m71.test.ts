import { ArrayContains } from '../../src/decorator/array/ArrayContains';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class ArrayContainsTarget {
  @ArrayContains(['a'])
  prop: any;
}

type ArrayContainsValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('ArrayContains validator', () => {
  const getValidator = (): ArrayContainsValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(ArrayContainsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => ArrayContainsValidator;
    return new constraintCls();
  };

  it('should return false for a non-array value when no validation arguments are given', () => {
    expect(getValidator().validate('a', undefined)).toBe(false);
  });

  it('should check the constraint values when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(['a', 'b'], { constraints: [['a']] })).toBe(true);
    expect(validator.validate(['b'], { constraints: [['a']] })).toBe(false);
  });
});
