import { IsLatitude } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('IsLatitude default message', () => {
  class MyClass {
    @IsLatitude()
    someProperty: any;
  }

  it('should report the default message with the property name when the value is invalid', () => {
    const validator = new Validator();
    const obj = new MyClass();
    obj.someProperty = 'asas';
    const errors = validator.validateSync(obj);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('someProperty');
    expect(errors[0].constraints).toEqual({
      isLatitude: 'someProperty must be a latitude string or number',
    });
  });
});
