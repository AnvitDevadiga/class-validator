import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class PromiseValueTarget {
  @IsString()
  name: Promise<string>;
}

describe('ValidationExecutor promise value handling', () => {
  const validator = new Validator();

  it('should validate a promise value synchronously when the property has no promise validation', () => {
    const object = new PromiseValueTarget();
    object.name = Promise.resolve('present');

    const errors = validator.validateSync(object);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(Object.keys(errors[0].constraints)).toEqual(['isString']);
  });
});
