import { IsMobilePhone } from '../../src/decorator/string/IsMobilePhone';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsMobilePhoneTarget {
  @IsMobilePhone('en-US')
  prop: any;
}

type IsMobilePhoneValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsMobilePhone validator', () => {
  const getValidator = (): { validator: IsMobilePhoneValidator; constraints: unknown[] } => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsMobilePhoneTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsMobilePhoneValidator;
    return { validator: new constraintCls(), constraints: metadata.constraints ?? [] };
  };

  it('should return true for a valid en-US phone number and false for a non-US one', () => {
    const { validator, constraints } = getValidator();
    expect(validator.validate('+14155552671', { constraints })).toBe(true);
    expect(validator.validate('+447911123456', { constraints })).toBe(false);
  });
});
