import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthBoundedTarget {
  @Length(2, 5)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args: unknown) => string;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthBoundedTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  const args = (value: unknown, constraints: unknown[]): unknown => ({
    value,
    constraints,
    targetName: 'LengthBoundedTarget',
    property: 'prop',
    object: {},
  });

  it('should describe a non-string value with no length with the range message rather than the max-length message', () => {
    expect(getValidator().defaultMessage(args(12345, [2, 5]))).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });
});
