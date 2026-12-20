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

  it('should return false for a non-string value when validation arguments are missing', () => {
    expect(getValidator().validate(4155552671, undefined)).toBe(false);
  });
});
