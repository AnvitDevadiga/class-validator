import { IsEnum } from '../../src/decorator/typechecker/IsEnum';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

enum Role {
  Admin = 'admin',
  User = 'user',
}

class IsEnumTarget {
  @IsEnum(Role)
  prop: any;
}

type IsEnumValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsEnum validator', () => {
  const getValidator = (): IsEnumValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsEnumTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsEnumValidator;
    return new constraintCls();
  };

  it('should fail inside the enum check, not on the validation arguments, when no validation arguments are given', () => {
    expect(() => getValidator().validate('guest', undefined)).toThrow(
      new TypeError('Cannot convert undefined or null to object')
    );
  });

  it('should check the enum members when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('admin', { constraints: [Role] })).toBe(true);
    expect(validator.validate('guest', { constraints: [Role] })).toBe(false);
  });
});
