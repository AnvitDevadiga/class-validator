import { IsMobilePhone } from '../../src/decorator/string/IsMobilePhone';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsMobilePhoneTarget {
  @IsMobilePhone('en-US')
  phone: any;
}

type IsMobilePhoneValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsMobilePhone validator', () => {
  const getValidator = (): IsMobilePhoneValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsMobilePhoneTarget, '', true, false)
      .filter(m => m.propertyName === 'phone');
    const constraintCls = metadata.constraintCls as unknown as new () => IsMobilePhoneValidator;
    return new constraintCls();
  };

  it('should return false for a non-string value when no validation arguments are given', () => {
    expect(getValidator().validate(4155552671, undefined)).toBe(false);
  });

  it('should check the phone number when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('+14155552671', { constraints: ['en-US'] })).toBe(true);
    expect(validator.validate('not a phone', { constraints: ['en-US'] })).toBe(false);
  });
});
