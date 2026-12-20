import { IsPhoneNumber } from '../../src/decorator/string/IsPhoneNumber';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsPhoneNumberTarget {
  @IsPhoneNumber()
  prop: any;
}

type IsPhoneNumberValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsPhoneNumber validator', () => {
  const getValidator = (): IsPhoneNumberValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsPhoneNumberTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsPhoneNumberValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('+14155552671', undefined)).not.toThrow();
    expect(getValidator().validate('+14155552671', undefined)).toBe(true);
  });

  it('should return false for an invalid phone number when no validation arguments are given', () => {
    expect(getValidator().validate('+1234', undefined)).toBe(false);
  });
});
