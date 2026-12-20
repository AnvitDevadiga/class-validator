import { MinDate } from '../../src/decorator/date/MinDate';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

class MinDateSample {
  date: unknown;
}

describe('MinDate validator without validation arguments', () => {
  it('should reject a non-date value when no validation arguments are given', () => {
    MinDate(new Date('2020-01-01T00:00:00.000Z'))(MinDateSample.prototype, 'date');

    const metadata = getMetadataStorage()
      .getTargetValidationMetadatas(MinDateSample, undefined, true, false)
      .find(meta => meta.propertyName === 'date');
    expect(metadata).toBeDefined();

    const ConstraintClass = metadata!.constraintCls as new () => { validate(value: unknown, args?: unknown): boolean };
    const constraint = new ConstraintClass();
    expect(constraint.validate('not a date', undefined)).toEqual(false);
  });
});
