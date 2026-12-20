import { getMetadataStorage } from '../../src';
import { IsIdentityCard } from '../../src/decorator/string/IsIdentityCard';

class IdentityCardSample {
  prop: string;
}

function getConstraint(): { validate: (value: unknown, args?: any) => boolean } {
  IsIdentityCard()(IdentityCardSample.prototype, 'prop');
  const metadata = getMetadataStorage()
    .getTargetValidationMetadatas(IdentityCardSample, undefined, true, false)
    .find(m => m.propertyName === 'prop');
  const ConstraintCls = metadata.constraintCls as any;
  return new ConstraintCls();
}

describe('IsIdentityCard validator without validation arguments', () => {
  it('should throw the invalid locale error when no arguments are given', () => {
    const constraint = getConstraint();
    expect(() => constraint.validate('123', undefined)).toThrow("Invalid locale 'undefined'");
  });

  it('should return true for a valid Spanish identity card when the locale is given', () => {
    const constraint = getConstraint();
    expect(constraint.validate('12345678Z', { constraints: ['ES'] })).toBe(true);
  });
});
