import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('inherited metadata with groups', () => {
  it('should validate inherited properties whose groups match the requested groups', () => {
    expect.assertions(4);

    class MyClass {
      @IsString({ groups: ['a'] })
      title: string;
    }

    class MySubClass extends MyClass {}

    const model = new MySubClass();
    (model as any).title = 123;
    return validator.validate(model, { groups: ['a'] }).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].target).toEqual(model);
      expect(errors[0].property).toEqual('title');
      expect(errors[0].constraints).toEqual({ isString: 'title must be a string' });
    });
  });
});
