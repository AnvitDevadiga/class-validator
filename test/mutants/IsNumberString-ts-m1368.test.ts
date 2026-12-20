import { IsNumberString } from '../../src/decorator/string/IsNumberString';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsNumberStringWithOptionsTarget {
  @IsNumberString({ no_symbols: true })
  prop: any;
}

type IsNumberStringValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsNumberString validator with options', () => {
  const getValidatorAndArgs = (): { validator: IsNumberStringValidator; args: unknown } => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsNumberStringWithOptionsTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsNumberStringValidator;
    return { validator: new constraintCls(), args: { constraints: metadata.constraints } };
  };

  it('should pass the given options to the numeric check', () => {
    const { validator, args } = getValidatorAndArgs();
    expect(validator.validate('123', args)).toBe(true);
    expect(validator.validate('1.5', args)).toBe(false);
  });
});
