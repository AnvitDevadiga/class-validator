import { NotEquals } from '../../src/decorator/common/NotEquals';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class NotEqualsTarget {
  @NotEquals('a')
  prop: any;
}

type NotEqualsValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('NotEquals validator', () => {
  const getValidator = (): NotEqualsValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(NotEqualsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => NotEqualsValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('a', undefined)).not.toThrow();
    expect(getValidator().validate('a', undefined)).toBe(true);
    expect(getValidator().validate(undefined, undefined)).toBe(false);
  });

  it('should check the value against the comparison when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('a', { constraints: ['a'] })).toBe(false);
    expect(validator.validate('b', { constraints: ['a'] })).toBe(true);
  });
});
