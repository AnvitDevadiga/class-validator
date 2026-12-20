import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthRangeTarget {
  @Length(1, 5)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args?: unknown) => string;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthRangeTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  it('should build the range message when no validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.defaultMessage()).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });
});
