import { IsISIN } from '../../src/decorator/string/IsISIN';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsISINTarget {
  @IsISIN()
  prop: any;
}

type IsISINValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsISIN validator', () => {
  const getValidator = (): IsISINValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsISINTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsISINValidator;
    return new constraintCls();
  };

  it('should return true for a valid ISIN', () => {
    expect(getValidator().validate('US0378331005', undefined)).toBe(true);
  });

  it('should return false for a non-string value', () => {
    expect(getValidator().validate(12345, undefined)).toBe(false);
  });

  it('should return false for a string that is not an ISIN', () => {
    expect(getValidator().validate('INVALID', undefined)).toBe(false);
  });
});
