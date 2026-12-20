import { IsCurrency } from '../../src/decorator/string/IsCurrency';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsCurrencyTarget {
  @IsCurrency()
  prop: any;
}

type IsCurrencyValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsCurrency validator', () => {
  const getValidator = (): IsCurrencyValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsCurrencyTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsCurrencyValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('10.00', undefined)).not.toThrow();
    expect(getValidator().validate('10.00', undefined)).toBe(true);
  });

  it('should return false for a string that is not a currency when no validation arguments are given', () => {
    expect(getValidator().validate('abc', undefined)).toBe(false);
  });
});
