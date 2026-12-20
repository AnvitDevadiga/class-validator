import { IsHash } from '../../src/decorator/string/IsHash';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsHashTarget {
  @IsHash('md5')
  prop: any;
}

type IsHashValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsHash validator', () => {
  const getValidator = (): IsHashValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsHashTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsHashValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('d41d8cd98f00b204e9800998ecf8427e', undefined)).not.toThrow();
  });

  it('should return false for a md5-looking hash when no validation arguments are given', () => {
    expect(getValidator().validate('d41d8cd98f00b204e9800998ecf8427e', undefined)).toBe(false);
  });
});
