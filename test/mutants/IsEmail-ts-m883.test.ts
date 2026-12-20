import { IsEmail } from '../../src/decorator/string/IsEmail';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsEmailTarget {
  @IsEmail({ allow_display_name: true })
  prop: any;
}

type IsEmailValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsEmail validator with options', () => {
  const getMetadata = () =>
    getMetadataStorage()
      .getTargetValidationMetadatas(IsEmailTarget, '', true, false)
      .filter(m => m.propertyName === 'prop')[0];

  const getValidator = (): IsEmailValidator => {
    const constraintCls = getMetadata().constraintCls as unknown as new () => IsEmailValidator;
    return new constraintCls();
  };

  it('should keep the options as the first constraint', () => {
    expect(getMetadata().constraints).toEqual([{ allow_display_name: true }]);
  });

  it('should accept a display name when allow_display_name is given in the constraints', () => {
    const args = { constraints: getMetadata().constraints };
    expect(getValidator().validate('John Doe <user@example.com>', args)).toBe(true);
  });

  it('should reject a display name when the constraints carry no options', () => {
    expect(getValidator().validate('John Doe <user@example.com>', { constraints: [] })).toBe(false);
  });
});
