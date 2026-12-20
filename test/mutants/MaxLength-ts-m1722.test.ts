import { MaxLength } from '../../src/decorator/string/MaxLength';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class MaxLengthTarget {
  @MaxLength(3)
  prop: any;
}

type MaxLengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('MaxLength validator', () => {
  const getValidator = (): MaxLengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(MaxLengthTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => MaxLengthValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('abc', undefined)).not.toThrow();
  });

  it('should check the length against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('abc', { constraints: [3] })).toBe(true);
    expect(validator.validate('abcd', { constraints: [3] })).toBe(false);
  });
});
