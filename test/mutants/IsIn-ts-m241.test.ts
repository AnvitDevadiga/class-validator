import { IsIn } from '../../src/decorator/common/IsIn';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsInTarget {
  @IsIn(['a', 'b'])
  prop: any;
}

type IsInValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsIn validator', () => {
  const getValidator = (): IsInValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsInTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsInValidator;
    return new constraintCls();
  };

  it('should return false without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate('a', undefined)).not.toThrow();
    expect(getValidator().validate('a', undefined)).toBe(false);
  });

  it('should check the value against the allowed values when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('a', { constraints: [['a', 'b']] })).toBe(true);
    expect(validator.validate('c', { constraints: [['a', 'b']] })).toBe(false);
  });
});
