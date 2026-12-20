import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthTarget {
  @Length(2, 4)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('abc', undefined)).not.toThrow();
  });

  it('should return true for a string within the constraints when no validation arguments are given', () => {
    expect(getValidator().validate('abc', undefined)).toBe(true);
  });

  it('should check the length against the constraints when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate('abc', { constraints: [2, 4] })).toBe(true);
    expect(validator.validate('a', { constraints: [2, 4] })).toBe(false);
  });
});
