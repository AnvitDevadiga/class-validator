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

  it('should use the locale given to the decorator when validating', () => {
    const { validator, constraints } = getValidator();
    expect(constraints[0]).toBe('en-US');
    expect(validator.validate('+447911123456', { constraints })).toBe(false);
    expect(validator.validate('+14155552671', { constraints })).toBe(true);
  });
});
