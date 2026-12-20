import { IsDivisibleBy } from '../../src/decorator/number/IsDivisibleBy';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsDivisibleByTarget {
  @IsDivisibleBy(2)
  prop: any;
}

type IsDivisibleByValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsDivisibleBy validator', () => {
  const getValidator = (): IsDivisibleByValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsDivisibleByTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsDivisibleByValidator;
    return new constraintCls();
  };

  it('should return false without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(4, undefined)).not.toThrow();
    expect(getValidator().validate(4, undefined)).toBe(false);
  });

  it('should check divisibility against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(4, { constraints: [2] })).toBe(true);
    expect(validator.validate(5, { constraints: [2] })).toBe(false);
  });
});
