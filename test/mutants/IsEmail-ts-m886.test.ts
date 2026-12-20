import { IsEmail } from '../../src/decorator/string/IsEmail';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsEmailTarget {
  @IsEmail()
  prop: any;
}

type IsEmailValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsEmail validator', () => {
  const getValidator = (): IsEmailValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsEmailTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsEmailValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('user@example.com', undefined)).not.toThrow();
  });

  it('should return true for a valid email when no validation arguments are given', () => {
    expect(getValidator().validate('user@example.com', undefined)).toBe(true);
  });

  it('should return false for an invalid email when no validation arguments are given', () => {
    expect(getValidator().validate('not-an-email', undefined)).toBe(false);
  });
});
