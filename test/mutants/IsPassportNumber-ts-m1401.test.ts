import { IsPassportNumber } from '../../src/decorator/string/IsPassportNumber';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsPassportNumberTarget {
  @IsPassportNumber('US')
  prop: any;
}

type IsPassportNumberValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsPassportNumber validator', () => {
  const getValidator = (): IsPassportNumberValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsPassportNumberTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsPassportNumberValidator;
    return new constraintCls();
  };

  it('should fail inside the passport check when no validation arguments are given', () => {
    expect(() => getValidator().validate('123456789', undefined)).toThrow(
      "Cannot read properties of undefined (reading 'toUpperCase')"
    );
  });

  it('should return false when the given value is not a string', () => {
    expect(getValidator().validate(123456789, { constraints: ['US'] })).toBe(false);
  });
});
