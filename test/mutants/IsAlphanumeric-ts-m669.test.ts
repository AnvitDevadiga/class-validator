import { IsAlphanumeric } from '../../src/decorator/string/IsAlphanumeric';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsAlphanumericTarget {
  @IsAlphanumeric()
  prop: any;
}

type IsAlphanumericValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsAlphanumeric validator', () => {
  const getValidator = (): IsAlphanumericValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsAlphanumericTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsAlphanumericValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('abc1', undefined)).not.toThrow();
    expect(getValidator().validate('abc1', undefined)).toBe(true);
  });

  it('should return false for a string containing non-alphanumeric characters when no validation arguments are given', () => {
    expect(getValidator().validate('abc-1', undefined)).toBe(false);
  });
});
