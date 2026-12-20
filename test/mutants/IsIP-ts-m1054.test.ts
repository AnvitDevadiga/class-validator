import { IsIP } from '../../src/decorator/string/IsIP';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsIPTarget {
  @IsIP()
  prop: any;
}

type IsIPValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsIP validator', () => {
  const getValidator = (): IsIPValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsIPTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsIPValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('127.0.0.1', undefined)).not.toThrow();
    expect(getValidator().validate('127.0.0.1', undefined)).toBe(true);
  });

  it('should return false for a non-IP string when no validation arguments are given', () => {
    expect(getValidator().validate('abc', undefined)).toBe(false);
  });
});
