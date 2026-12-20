import { MaxDate } from '../../src/decorator/date/MaxDate';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

const LIMIT = new Date('2020-01-01T00:00:00.000Z');

class MaxDateTarget {
  @MaxDate(LIMIT)
  prop: any;
}

type MaxDateValidator = {
  validate: (value: unknown, args?: unknown) => boolean;
};

describe('MaxDate validator', () => {
  const getValidator = (): MaxDateValidator => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(MaxDateTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    const constraintCls = metadata.constraintCls as unknown as new () => MaxDateValidator;
    return new constraintCls();
  };

  it('should return false without throwing for a non-date value when no validation arguments are given', () => {
    expect(() => getValidator().validate('not a date', undefined)).not.toThrow();
    expect(getValidator().validate('not a date', undefined)).toBe(false);
  });

  it('should check the date against the constraint when validation arguments are given', () => {
    const validator = getValidator();
    expect(validator.validate(new Date('2019-12-31T00:00:00.000Z'), { constraints: [LIMIT] })).toBe(true);
    expect(validator.validate(new Date('2020-01-02T00:00:00.000Z'), { constraints: [LIMIT] })).toBe(false);
  });
});
