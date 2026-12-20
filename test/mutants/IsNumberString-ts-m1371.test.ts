import { IsNumberString } from '../../src/decorator/string/IsNumberString';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsNumberStringTarget {
  @IsNumberString()
  prop: any;
}

type IsNumberStringValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsNumberString validator', () => {
  const getValidator = (): IsNumberStringValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsNumberStringTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsNumberStringValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('123', undefined)).not.toThrow();
    expect(getValidator().validate('123', undefined)).toBe(true);
  });

  it('should return false for a non-numeric string when no validation arguments are given', () => {
    expect(getValidator().validate('12a', undefined)).toBe(false);
  });
});
