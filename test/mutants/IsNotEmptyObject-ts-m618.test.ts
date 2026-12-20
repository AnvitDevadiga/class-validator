import { IsNotEmptyObject } from '../../src/decorator/object/IsNotEmptyObject';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsNotEmptyObjectNonNullableTarget {
  @IsNotEmptyObject({ nullable: false })
  prop: any;
}

type IsNotEmptyObjectValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsNotEmptyObject validator with nullable option', () => {
  const getValidatorWithArgs = (): { validator: IsNotEmptyObjectValidator; args: { constraints: unknown[] } } => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsNotEmptyObjectNonNullableTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsNotEmptyObjectValidator;
    return { validator: new constraintCls(), args: { constraints: metadata.constraints } };
  };

  it('should return false for an object with a null property when the decorator sets nullable to false', () => {
    const { validator, args } = getValidatorWithArgs();
    expect(validator.validate({ key: null }, args)).toBe(false);
  });

  it('should return true for a non-empty object when the decorator sets nullable to false', () => {
    const { validator, args } = getValidatorWithArgs();
    expect(validator.validate({ key: 'value' }, args)).toBe(true);
  });
});
