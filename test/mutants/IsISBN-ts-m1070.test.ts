import { IsISBN } from '../../src/decorator/string/IsISBN';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsISBNTarget {
  @IsISBN()
  prop: any;
}

type IsISBNValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsISBN validator', () => {
  const getValidator = (): IsISBNValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsISBNTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsISBNValidator;
    return new constraintCls();
  };

  it('should not throw when no validation arguments are given', () => {
    expect(() => getValidator().validate('9783161484100', undefined)).not.toThrow();
  });

  it('should return true for a valid ISBN-13 when no validation arguments are given', () => {
    expect(getValidator().validate('9783161484100', undefined)).toBe(true);
  });
});
