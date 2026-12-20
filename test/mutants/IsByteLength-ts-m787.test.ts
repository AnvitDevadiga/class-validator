import { IsByteLength } from '../../src/decorator/string/IsByteLength';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsByteLengthTarget {
  @IsByteLength(2, 4)
  prop: any;
}

type IsByteLengthValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsByteLength validator', () => {
  const getValidator = (): IsByteLengthValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsByteLengthTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsByteLengthValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('abc', undefined)).not.toThrow();
  });

  it('should return true for a string whose byte length is within the constraints when no validation arguments are given', () => {
    expect(getValidator().validate('abc', undefined)).toBe(true);
  });
});
