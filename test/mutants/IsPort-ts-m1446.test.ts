import { IsPort } from '../../src/decorator/string/IsPort';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsPortTarget {
  @IsPort()
  prop: any;
}

type IsPortValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsPort validator', () => {
  const getValidator = (): IsPortValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsPortTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsPortValidator;
    return new constraintCls();
  };

  it('should return true for a valid port number string', () => {
    expect(getValidator().validate('8080')).toBe(true);
  });

  it('should return false for a port number outside the valid range', () => {
    expect(getValidator().validate('70000')).toBe(false);
  });
});
