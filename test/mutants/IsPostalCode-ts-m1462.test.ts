import { IsPostalCode } from '../../src/decorator/string/IsPostalCode';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsPostalCodeTarget {
  @IsPostalCode('US')
  prop: any;
}

type IsPostalCodeValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsPostalCode validator', () => {
  const getValidator = (): IsPostalCodeValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsPostalCodeTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsPostalCodeValidator;
    return new constraintCls();
  };

  it('should fail inside the postal code check when no validation arguments are given', () => {
    expect(() => getValidator().validate('12345', undefined)).toThrow("Invalid locale 'undefined'");
  });

  it('should return false when the given value is not a string', () => {
    expect(getValidator().validate(12345, { constraints: ['US'] })).toBe(false);
  });

  it('should return true for a valid US postal code with the locale from the constraints', () => {
    expect(getValidator().validate('12345', { constraints: ['US'] })).toBe(true);
  });
});
