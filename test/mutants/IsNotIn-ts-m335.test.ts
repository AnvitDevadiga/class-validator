import { IsNotIn } from '../../src/decorator/common/IsNotIn';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsNotInTarget {
  @IsNotIn(['a', 'b'])
  prop: any;
}

type IsNotInValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsNotIn validator', () => {
  const getValidator = (): IsNotInValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsNotInTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsNotInValidator;
    return new constraintCls();
  };

  it('should return true without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate('a', undefined)).not.toThrow();
    expect(getValidator().validate('a', undefined)).toBe(true);
  });

  it('should check the value against the disallowed values when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('a', { constraints: [['a', 'b']] })).toBe(false);
    expect(validator.validate('c', { constraints: [['a', 'b']] })).toBe(true);
  });
});
