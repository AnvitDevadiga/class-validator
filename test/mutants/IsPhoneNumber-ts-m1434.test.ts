import { IsPhoneNumber } from '../../src/decorator/string/IsPhoneNumber';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsPhoneNumberTarget {
  @IsPhoneNumber()
  prop: any;
}

type IsPhoneNumberValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args?: unknown) => string | undefined;
};

describe('IsPhoneNumber default message', () => {
  const getValidator = (): IsPhoneNumberValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsPhoneNumberTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsPhoneNumberValidator;
    return new constraintCls();
  };

  it('should return the default message with the property name and phone number wording', () => {
    expect(getValidator().defaultMessage({ property: 'prop' } as unknown)).toBe(
      '$property must be a valid phone number'
    );
  });
});
