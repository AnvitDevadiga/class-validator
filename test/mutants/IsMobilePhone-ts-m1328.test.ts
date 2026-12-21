import { IsMobilePhone } from '../../src/decorator/string/IsMobilePhone';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsMobilePhoneTarget {
  @IsMobilePhone('en-US')
  phone: any;
}

type IsMobilePhoneValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args: { property: string }) => string;
};

describe('IsMobilePhone validator', () => {
  const getValidator = (): IsMobilePhoneValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsMobilePhoneTarget, '', true, false)
      .filter(m => m.propertyName === 'phone');
    const constraintCls = metadata.constraintCls as unknown as new () => IsMobilePhoneValidator;
    return new constraintCls();
  };

  it('should build the default message template for the property', () => {
    expect(getValidator().defaultMessage({ property: 'phone' })).toBe('$property must be a phone number');
  });
});
