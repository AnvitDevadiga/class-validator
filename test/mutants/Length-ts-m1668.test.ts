import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthTarget {
  @Length(3, 2)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args: unknown) => string;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  const args = (value: unknown): unknown => ({
    value,
    constraints: [3, 2],
    targetName: 'LengthTarget',
    property: 'prop',
    object: {},
  });

  it('should reject a string longer than the max when its length equals the min', () => {
    expect(getValidator().validate('abc', { constraints: [3, 2] })).toBe(false);
  });

  it('should describe a too-long string with the max-length message when its length equals the min', () => {
    expect(getValidator().defaultMessage(args('abc'))).toBe(
      '$property must be shorter than or equal to $constraint2 characters'
    );
  });

  it('should describe a too-short string with the min-length message', () => {
    expect(getValidator().defaultMessage(args('a'))).toBe(
      '$property must be longer than or equal to $constraint1 characters'
    );
  });
});
