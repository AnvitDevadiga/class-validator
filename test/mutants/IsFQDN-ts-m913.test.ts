import { IsFQDN } from '../../src/decorator/string/IsFQDN';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsFQDNOptionsTarget {
  @IsFQDN({ require_tld: false })
  prop: any;
}

type IsFQDNValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsFQDN validator with options', () => {
  const getValidatorAndConstraints = (): { validator: IsFQDNValidator; constraints: unknown[] } => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsFQDNOptionsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsFQDNValidator;
    return { validator: new constraintCls(), constraints: metadata.constraints as unknown[] };
  };

  it('should pass the given options to the validator', () => {
    const { validator, constraints } = getValidatorAndConstraints();
    expect(constraints).toEqual([{ require_tld: false }]);
    expect(validator.validate('localhost', { constraints })).toBe(true);
  });

  it('should still reject a value that is not a string when options are given', () => {
    const { validator, constraints } = getValidatorAndConstraints();
    expect(validator.validate(42, { constraints })).toBe(false);
  });
});
