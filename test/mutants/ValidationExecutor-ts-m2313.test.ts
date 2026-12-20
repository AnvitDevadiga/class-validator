import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class PlainPromiseTarget {
  @IsString()
  name: any;
}

describe('ValidationExecutor promise handling', () => {
  const validator = new Validator();

  it('should validate a promise value without awaiting it when no promise validation is declared', async () => {
    const target = new PlainPromiseTarget();
    target.name = Promise.resolve('abc');

    const errors = await validator.validate(target);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
