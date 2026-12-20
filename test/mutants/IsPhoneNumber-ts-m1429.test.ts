import { IsPhoneNumber } from '../../src/decorator/string/IsPhoneNumber';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsPhoneNumberRegionTarget {
  @IsPhoneNumber('DE')
  prop: any;
}

type IsPhoneNumberValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsPhoneNumber validator with region', () => {
  const getValidatorAndArgs = (): { validator: IsPhoneNumberValidator; args: { constraints: unknown[] } } => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsPhoneNumberRegionTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsPhoneNumberValidator;
    return { validator: new constraintCls(), args: { constraints: metadata.constraints } };
  };

  it('should accept a national number that is valid for the configured region', () => {
    const { validator, args } = getValidatorAndArgs();
    expect(validator.validate('015112345678', args)).toBe(true);
  });

  it('should reject the same national number when no region is configured', () => {
    const { validator } = getValidatorAndArgs();
    expect(validator.validate('015112345678', { constraints: [] })).toBe(false);
  });
});
