import { Max } from '../../src/decorator/number/Max';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class MaxTarget {
  @Max(10)
  prop: any;
}

type MaxValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('Max validator', () => {
  const getValidator = (): MaxValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(MaxTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => MaxValidator;
    return new constraintCls();
  };

  it('should return false without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(5, undefined)).not.toThrow();
    expect(getValidator().validate(5, undefined)).toBe(false);
  });

  it('should check the value against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(5, { constraints: [10] })).toBe(true);
    expect(validator.validate(11, { constraints: [10] })).toBe(false);
  });
});
