import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthTarget {
  @Length(2, 4)
  prop: any;
}

type LengthValidator = {
  defaultMessage: (args?: unknown) => string;
};

describe('Length validator message', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  it('should use the shorter-than message only when the value is longer than the max', () => {
    const validator = getValidator();
    const args = { value: 'abcde', constraints: [2, 4], property: 'prop' };
    expect(validator.defaultMessage(args)).toBe('$property must be shorter than or equal to $constraint2 characters');
  });

  it('should use the combined message when the value length equals the max', () => {
    const validator = getValidator();
    const args = { value: 'abcd', constraints: [2, 4], property: 'prop' };
    expect(validator.defaultMessage(args)).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });
});
