import { Matches } from '../../src/decorator/string/Matches';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('Matches', () => {
  class Sample {
    field: any;
  }

  it('should return false when the validation arguments are missing and the value is not a string', () => {
    Matches(/abc/)(Sample.prototype, 'field');
    const metadata = getMetadataStorage()
      .getTargetValidationMetadatas(Sample, undefined, true, false)
      .find(m => m.propertyName === 'field' && m.constraintCls !== undefined);
    const constraint: any = new (metadata!.constraintCls as any)();

    expect(constraint.validate(123, undefined)).toBe(false);
    expect(constraint.validate(null, undefined)).toBe(false);
  });
});
