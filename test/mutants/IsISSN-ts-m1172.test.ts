import { IsISSN, getMetadataStorage } from '../../src';

describe('IsISSN', () => {
  class MyClass {
    @IsISSN()
    someProperty: string;
  }

  const getConstraint = () => {
    const metadata = getMetadataStorage()
      .getTargetValidationMetadatas(MyClass, undefined, true, false)
      .find(m => m.propertyName === 'someProperty');
    const ConstraintCls = metadata.constraintCls as new () => { validate: (value: unknown, args: unknown) => boolean };
    return new ConstraintCls();
  };

  it('should validate a value when no validation arguments are passed', () => {
    const constraint = getConstraint();
    expect(() => constraint.validate('0378-5955', undefined)).not.toThrow();
    expect(constraint.validate('0378-5955', undefined)).toBe(true);
    expect(constraint.validate('0378-5956', undefined)).toBe(false);
  });
});
