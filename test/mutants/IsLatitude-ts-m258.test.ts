import { IsLatitude } from '../../src/decorator/common/IsLatitude';
import { Validator } from '../../src/validation/Validator';

describe('IsLatitude', () => {
  class MyClass {
    @IsLatitude()
    someProperty: any;
  }

  it('should report the isLatitude constraint name when the value is not a latitude', () => {
    const validator = new Validator();
    const obj = new MyClass();
    obj.someProperty = 'asas';

    const errors = validator.validateSync(obj);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('someProperty');
    expect(Object.keys(errors[0].constraints!)).toEqual(['isLatitude']);
    expect(errors[0].constraints!['isLatitude']).toBe('someProperty must be a latitude string or number');
  });
});
