import { NotContains } from '../../src/decorator/string/NotContains';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class NotContainsTarget {
  @NotContains('a')
  prop: any;
}

type NotContainsValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('NotContains validator', () => {
  const getValidator = (): NotContainsValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(NotContainsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => NotContainsValidator;
    return new constraintCls();
  };

  it('should accept a missing validation arguments object without reading its constraints', () => {
    expect(getValidator().validate('abc', undefined)).toBe(false);
  });

  it('should check the seed given in the validation arguments', () => {
    const validator = getValidator();
    expect(validator.validate('abc', { constraints: ['b'] })).toBe(false);
    expect(validator.validate('abc', { constraints: ['x'] })).toBe(true);
  });
});
