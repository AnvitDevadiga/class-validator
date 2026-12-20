import { IsAlpha } from '../../src/decorator/string/IsAlpha';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsAlphaTarget {
  @IsAlpha()
  prop: any;
}

type IsAlphaValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsAlpha validator', () => {
  const getValidator = (): IsAlphaValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsAlphaTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsAlphaValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('abc', undefined)).not.toThrow();
    expect(getValidator().validate('abc', undefined)).toBe(true);
  });

  it('should return false for a string containing non-letter characters when no validation arguments are given', () => {
    expect(getValidator().validate('abc1', undefined)).toBe(false);
  });
});
