import { IsAlphanumeric } from '../../src/decorator/string/IsAlphanumeric';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsAlphanumericLocaleTarget {
  @IsAlphanumeric('de-DE')
  prop: any;
}

type IsAlphanumericValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsAlphanumeric validator with locale', () => {
  const getMetadata = () => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsAlphanumericLocaleTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    return metadata;
  };

  const getValidator = (): IsAlphanumericValidator => {
    const metadata = getMetadata();
    const constraintCls = metadata.constraintCls as unknown as new () => IsAlphanumericValidator;
    return new constraintCls();
  };

  it('should pass the locale given to the decorator as the first constraint', () => {
    expect(getMetadata().constraints).toEqual(['de-DE']);
  });

  it('should accept a locale specific letter when the decorator locale is used', () => {
    const args = { constraints: getMetadata().constraints };
    expect(getValidator().validate('äb1', args)).toBe(true);
  });

  it('should reject a locale specific letter when no locale is given', () => {
    expect(getValidator().validate('äb1', { constraints: [] })).toBe(false);
  });
});
