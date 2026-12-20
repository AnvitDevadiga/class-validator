import { IsDecimal } from '../../src/decorator/string/IsDecimal';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsDecimalTarget {
  @IsDecimal()
  prop: any;
}

type IsDecimalValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsDecimal validator', () => {
  const getValidator = (): IsDecimalValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsDecimalTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsDecimalValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('1.5', undefined)).not.toThrow();
    expect(getValidator().validate('1.5', undefined)).toBe(true);
  });

  it('should return false for a non-decimal string when no validation arguments are given', () => {
    expect(getValidator().validate('abc', undefined)).toBe(false);
  });

  it('should check the value against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('1.23', { constraints: [{ decimal_digits: '2' }] })).toBe(true);
    expect(validator.validate('1.234', { constraints: [{ decimal_digits: '2' }] })).toBe(false);
  });
});
