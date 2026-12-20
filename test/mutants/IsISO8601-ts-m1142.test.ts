import { IsISO8601 } from '../../src/decorator/string/IsISO8601';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsISO8601Target {
  @IsISO8601()
  prop: any;
}

type IsISO8601Validator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsISO8601 validator', () => {
  const getValidator = (): IsISO8601Validator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsISO8601Target, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsISO8601Validator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('2020-01-01', undefined)).not.toThrow();
    expect(getValidator().validate('2020-01-01', undefined)).toBe(true);
  });

  it('should return false for a string that is not an ISO 8601 date when no validation arguments are given', () => {
    expect(getValidator().validate('not-a-date', undefined)).toBe(false);
  });
});
