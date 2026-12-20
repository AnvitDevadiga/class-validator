import { Min } from '../../src/decorator/number/Min';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class MinTarget {
  @Min(5)
  prop: any;
}

type MinValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('Min validator', () => {
  const getValidator = (): MinValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(MinTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => MinValidator;
    return new constraintCls();
  };

  it('should return false without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(10, undefined)).not.toThrow();
    expect(getValidator().validate(10, undefined)).toBe(false);
  });

  it('should check the value against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(10, { constraints: [5] })).toBe(true);
    expect(validator.validate(5, { constraints: [5] })).toBe(true);
    expect(validator.validate(3, { constraints: [5] })).toBe(false);
  });
});
