import { IsUrl } from '../../src/decorator/string/IsUrl';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsUrlTarget {
  @IsUrl()
  prop: any;
}

type IsUrlValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsUrl validator', () => {
  const getValidator = (): IsUrlValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsUrlTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsUrlValidator;
    return new constraintCls();
  };

  it('should accept a URL without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate('https://example.com', undefined)).not.toThrow();
    expect(getValidator().validate('https://example.com', undefined)).toBe(true);
  });

  it('should reject a non-URL string when no validation arguments are given', () => {
    expect(getValidator().validate('not a url', undefined)).toBe(false);
  });
});
