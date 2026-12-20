import { IsRgbColor } from '../../src/decorator/string/IsRgbColor';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsRgbColorTarget {
  @IsRgbColor()
  prop: any;
}

type IsRgbColorValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsRgbColor validator', () => {
  const getValidator = (): IsRgbColorValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsRgbColorTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsRgbColorValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('rgb(255,0,0)', undefined)).not.toThrow();
    expect(getValidator().validate('rgb(255,0,0)', undefined)).toBe(true);
  });

  it('should return false for a string that is not an RGB color when no validation arguments are given', () => {
    expect(getValidator().validate('abc', undefined)).toBe(false);
  });
});
