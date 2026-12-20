import { IsUUID } from '../../src/decorator/string/IsUUID';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsUUIDTarget {
  @IsUUID()
  prop: any;
}

type IsUUIDValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsUUID validator', () => {
  const getValidator = (): IsUUIDValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsUUIDTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsUUIDValidator;
    return new constraintCls();
  };

  it('should accept a UUID when no validation arguments are given', () => {
    expect(getValidator().validate('123e4567-e89b-42d3-a456-426614174000', undefined)).toBe(true);
  });

  it('should reject a non-UUID string when no validation arguments are given', () => {
    expect(getValidator().validate('not-a-uuid', undefined)).toBe(false);
  });
});
