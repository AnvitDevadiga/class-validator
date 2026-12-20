import { IsNotEmptyObject } from '../../src/decorator/object/IsNotEmptyObject';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsNotEmptyObjectTarget {
  @IsNotEmptyObject()
  prop: any;
}

type IsNotEmptyObjectValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsNotEmptyObject validator', () => {
  const getValidator = (): IsNotEmptyObjectValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsNotEmptyObjectTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsNotEmptyObjectValidator;
    return new constraintCls();
  };

  it('should return true for a non-empty object when no validation arguments are given', () => {
    expect(getValidator().validate({ a: 1 }, undefined)).toBe(true);
  });

  it('should return false for an empty object when no validation arguments are given', () => {
    expect(getValidator().validate({}, undefined)).toBe(false);
  });
});
