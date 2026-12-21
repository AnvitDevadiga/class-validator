import { Validator } from '../../src';
import { IsISO31661Numeric } from '../../src/decorator/string/IsISO31661Numeric';

describe('IsISO31661Numeric', () => {
  class MyClass {
    @IsISO31661Numeric()
    someProperty: string;
  }

  it('should return the default error message text for an invalid country code', () => {
    const validator = new Validator();
    const obj = new MyClass();
    obj.someProperty = 'NL';
    const errors = validator.validateSync(obj);
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      isISO31661Numeric: 'someProperty must be a valid ISO 3166-1 numeric country code',
    });
  });
});
