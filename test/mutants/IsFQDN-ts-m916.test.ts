import { IsFQDN } from '../../src/decorator/string/IsFQDN';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsFQDNTarget {
  @IsFQDN()
  prop: any;
}

type IsFQDNValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsFQDN validator', () => {
  const getValidator = (): IsFQDNValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsFQDNTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsFQDNValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('domain.com', undefined)).not.toThrow();
    expect(getValidator().validate('domain.com', undefined)).toBe(true);
  });

  it('should return false for a single label without a TLD when no validation arguments are given', () => {
    expect(getValidator().validate('localhost', undefined)).toBe(false);
  });
});
