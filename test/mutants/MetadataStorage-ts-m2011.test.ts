import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should validate decorators without groups when strictGroups is enabled and no groups are given', () => {
    class MyPayload {
      @IsString()
      name: string;
    }

    const validator = new Validator();
    const instance = new MyPayload();
    (instance as any).name = 123;

    const errors = validator.validateSync(instance, { strictGroups: true });

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('name');
    expect(errors[0].constraints).toEqual({ isString: 'name must be a string' });
  });
});
