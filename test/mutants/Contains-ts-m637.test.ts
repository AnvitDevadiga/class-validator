import { Contains } from '../../src/decorator/string/Contains';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('Contains', () => {
  class Sample {
    field: any;
  }

  it('should return false when the validation arguments are missing and the value is not a string', () => {
    Contains('abc')(Sample.prototype, 'field');
    const metadata = getMetadataStorage()
      .getTargetValidationMetadatas(Sample, undefined, true, false)
      .find(m => m.propertyName === 'field' && m.constraintCls !== undefined);
    const constraint: any = new (metadata!.constraintCls as any)();

    expect(constraint.validate(123, undefined)).toBe(false);
    expect(constraint.validate(null, undefined)).toBe(false);
  });
});
