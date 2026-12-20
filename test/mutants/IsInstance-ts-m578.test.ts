import { IsInstance } from '../../src/decorator/object/IsInstance';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsInstanceTarget {
  @IsInstance(Date)
  prop: any;
}

type IsInstanceValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('IsInstance validator', () => {
  const getValidator = (): IsInstanceValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsInstanceTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsInstanceValidator;
    return new constraintCls();
  };

  it('should return a falsy value without throwing when no validation arguments are given', () => {
    expect(() => getValidator().validate(new Date(), undefined)).not.toThrow();
    expect(getValidator().validate(new Date(), undefined)).toBeFalsy();
  });
});
