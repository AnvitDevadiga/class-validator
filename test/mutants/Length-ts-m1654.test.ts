import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthNullMaxTarget {
  @Length(undefined as unknown as number, null as unknown as number)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args?: unknown) => string;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthNullMaxTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  it('should build the range message when the maximum is null and the value is too long', () => {
    const validator = getValidator();
    const args = { constraints: [undefined, null], value: 'abc' };
    expect(validator.validate('abc', args)).toBe(false);
    expect(validator.defaultMessage(args)).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });
});
