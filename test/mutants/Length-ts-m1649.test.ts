import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthNoMinTarget {
  @Length(undefined as unknown as number, 3)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args?: unknown) => string;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthNoMinTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  it('should build the range message when the minimum constraint is missing and the value is empty', () => {
    const validator = getValidator();
    const message = validator.defaultMessage({ constraints: [undefined, 3], value: '' });
    expect(message).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });
});
