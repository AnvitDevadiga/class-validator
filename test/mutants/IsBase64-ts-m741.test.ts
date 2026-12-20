import { IsBase64 } from '../../src/decorator/string/IsBase64';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsBase64Target {
  @IsBase64()
  prop: any;
}

type IsBase64Validator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsBase64 validator', () => {
  const getValidator = (): IsBase64Validator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsBase64Target, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsBase64Validator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('aGVsbG8=', undefined)).not.toThrow();
    expect(getValidator().validate('aGVsbG8=', undefined)).toBe(true);
  });

  it('should return false for a string that is not base64 when no validation arguments are given', () => {
    expect(getValidator().validate('not base64!', undefined)).toBe(false);
  });
});
