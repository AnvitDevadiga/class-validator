import { IsAlpha } from '../../src/decorator/string/IsAlpha';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsAlphaLocaleTarget {
  @IsAlpha('de-DE')
  prop: any;
}

type IsAlphaValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsAlpha validator with locale', () => {
  const getMetadata = () => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsAlphaLocaleTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    return metadata;
  };

  const getValidator = (): IsAlphaValidator => {
    const constraintCls = getMetadata().constraintCls as unknown as new () => IsAlphaValidator;
    return new constraintCls();
  };

  it('should store the locale as the validation constraint', () => {
    expect(getMetadata().constraints).toEqual(['de-DE']);
  });

  it('should accept umlauts using the stored locale constraint', () => {
    const args = { constraints: getMetadata().constraints };
    expect(getValidator().validate('äbc', args)).toBe(true);
  });
});
