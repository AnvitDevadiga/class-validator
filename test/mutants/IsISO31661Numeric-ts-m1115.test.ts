import { Validator } from '../../src';
import { IsISO31661Numeric } from '../../src/decorator/string/IsISO31661Numeric';

describe('IsISO31661Numeric', () => {
  class MyClass {
    @IsISO31661Numeric()
    someProperty: string;
  }

  it('should report the constraint under the isISO31661Numeric name for an invalid country code', () => {
    const validator = new Validator();
    const obj = new MyClass();
    obj.someProperty = 'NL';
    const errors = validator.validateSync(obj);
    expect(errors).toHaveLength(1);
    expect(Object.keys(errors[0].constraints)).toEqual(['isISO31661Numeric']);
  });
});
