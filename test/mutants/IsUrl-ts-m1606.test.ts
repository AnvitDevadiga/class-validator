import { IsUrl } from '../../src/decorator/string/IsUrl';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsUrlWithOptionsTarget {
  @IsUrl({ require_tld: false })
  prop: any;
}

type IsUrlValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsUrl validator with options', () => {
  const getValidator = (): IsUrlValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsUrlWithOptionsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsUrlValidator;
    return new constraintCls();
  };

  const getConstraints = (): unknown[] => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsUrlWithOptionsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    return metadata.constraints as unknown[];
  };

  it('should pass the given options through as the first constraint', () => {
    expect(getConstraints()).toEqual([{ require_tld: false }]);
  });

  it('should accept a TLD-less URL when require_tld is false', () => {
    const args = { constraints: getConstraints() };
    expect(getValidator().validate('http://localhost', args)).toBe(true);
  });
});
