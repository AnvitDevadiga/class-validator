import { IsCurrency } from '../../src/decorator/string/IsCurrency';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsCurrencyOptionsTarget {
  @IsCurrency({ allow_negatives: false })
  prop: any;
}

type IsCurrencyValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsCurrency validator with options', () => {
  const getMetadata = () => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsCurrencyOptionsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    return metadata;
  };

  const getValidator = (): IsCurrencyValidator => {
    const constraintCls = getMetadata().constraintCls as unknown as new () => IsCurrencyValidator;
    return new constraintCls();
  };

  it('should store the currency options as the validation constraint', () => {
    expect(getMetadata().constraints).toEqual([{ allow_negatives: false }]);
  });

  it('should reject a negative amount using the stored options constraint', () => {
    const args = { constraints: getMetadata().constraints };
    expect(getValidator().validate('-10.00', args)).toBe(false);
  });

  it('should accept a positive amount using the stored options constraint', () => {
    const args = { constraints: getMetadata().constraints };
    expect(getValidator().validate('10.00', args)).toBe(true);
  });
});
