import { Length } from '../../src/decorator/string/Length';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class LengthUnboundedTarget {
  @Length(2, null)
  prop: any;
}

type LengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
  defaultMessage: (args: unknown) => string;
};

describe('Length validator', () => {
  const getValidator = (): LengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(LengthUnboundedTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => LengthValidator;
    return new constraintCls();
  };

  const args = (value: unknown, constraints: unknown[]): unknown => ({
    value,
    constraints,
    targetName: 'LengthUnboundedTarget',
    property: 'prop',
    object: {},
  });

  it('should describe a value with no min and no max bound with the range message rather than the max-length message', () => {
    expect(getValidator().defaultMessage(args('abc', [null, null]))).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });

  it('should describe a value with no max bound with the range message rather than the max-length message', () => {
    expect(getValidator().defaultMessage(args('abc', [2, null]))).toBe(
      '$property must be longer than or equal to $constraint1 and shorter than or equal to $constraint2 characters'
    );
  });
});
