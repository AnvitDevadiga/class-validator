import { ArrayNotContains } from '../../src/decorator/array/ArrayNotContains';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class ArrayNotContainsTarget {
  @ArrayNotContains(['a'])
  prop: any;
}

type ArrayNotContainsValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('ArrayNotContains validator', () => {
  const getValidator = (): ArrayNotContainsValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(ArrayNotContainsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => ArrayNotContainsValidator;
    return new constraintCls();
  };

  it('should fail on missing validation arguments while reading the array check', () => {
    expect(() => getValidator().validate(['a', 'b'], undefined)).toThrow("reading 'every'");
  });

  it('should check the constraint values when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(['a', 'b'], { constraints: [['a']] })).toBe(false);
    expect(validator.validate(['b'], { constraints: [['a']] })).toBe(true);
  });
});
