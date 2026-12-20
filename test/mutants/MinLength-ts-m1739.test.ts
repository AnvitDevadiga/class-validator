import { MinLength } from '../../src/decorator/string/MinLength';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class MinLengthTarget {
  @MinLength(3)
  prop: any;
}

type MinLengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('MinLength validator', () => {
  const getValidator = (): MinLengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(MinLengthTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => MinLengthValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('abc', undefined)).not.toThrow();
  });

  it('should check the value against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('abcd', { constraints: [3] })).toBe(true);
    expect(validator.validate('ab', { constraints: [3] })).toBe(false);
  });
});
