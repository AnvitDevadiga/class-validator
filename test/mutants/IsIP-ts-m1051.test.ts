import { IsIP } from '../../src/decorator/string/IsIP';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsIPv4Target {
  @IsIP('4')
  prop: any;
}

type IsIPValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsIP validator with version', () => {
  const getValidatorAndConstraints = (): { validator: IsIPValidator; constraints: unknown[] } => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsIPv4Target, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsIPValidator;
    return { validator: new constraintCls(), constraints: metadata.constraints ?? [] };
  };

  it('should accept an IPv4 address when version 4 is given', () => {
    const { validator, constraints } = getValidatorAndConstraints();
    expect(validator.validate('127.0.0.1', { constraints })).toBe(true);
  });

  it('should reject an IPv6 address when version 4 is given', () => {
    const { validator, constraints } = getValidatorAndConstraints();
    expect(validator.validate('::1', { constraints })).toBe(false);
  });
});
