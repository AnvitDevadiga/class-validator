import { IsInstance } from '../../src/decorator/object/IsInstance';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class IsInstanceTarget {
  @IsInstance(Date)
  prop: any;
}

type IsInstanceConstraint = {
  defaultMessage: (args: unknown) => string;
};

describe('IsInstance default message without validation arguments', () => {
  const getConstraint = (): IsInstanceConstraint => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsInstanceTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => IsInstanceConstraint;
    return new constraintCls();
  };

  it('should return the falsy value message when no validation arguments are given', () => {
    expect(getConstraint().defaultMessage(undefined)).toBe(
      'isInstance decorator expects and object as value, but got falsy value.'
    );
  });
});
