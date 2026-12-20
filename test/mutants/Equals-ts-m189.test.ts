import { Equals } from '../../src/decorator/common/Equals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class EqualsTarget {
  @Equals('a')
  prop: any;
}

type EqualsValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('Equals validator', () => {
  const getValidator = (): EqualsValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(EqualsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => EqualsValidator;
    return new constraintCls();
  };

  it('should compare the value without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(undefined, undefined)).not.toThrow();
    expect(getValidator().validate(undefined, undefined)).toBe(true);
    expect(getValidator().validate('a', undefined)).toBe(false);
  });

  it('should check the value against the comparison when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('a', { constraints: ['a'] })).toBe(true);
    expect(validator.validate('b', { constraints: ['a'] })).toBe(false);
  });
});
