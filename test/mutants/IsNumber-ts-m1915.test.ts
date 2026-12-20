import { IsNumber } from '../../src/decorator/typechecker/IsNumber';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsNumberTarget {
  @IsNumber()
  prop: any;
}

type IsNumberValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsNumber validator', () => {
  const getValidator = (): IsNumberValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsNumberTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsNumberValidator;
    return new constraintCls();
  };

  it('should check the value when no validation arguments are given', () => {
    expect(() => getValidator().validate(5, undefined)).not.toThrow();
    expect(getValidator().validate(5, undefined)).toBe(true);
    expect(getValidator().validate('5', undefined)).toBe(false);
  });
});
