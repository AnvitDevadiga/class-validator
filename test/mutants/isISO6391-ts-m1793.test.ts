import { Validator } from '../../src/validation/Validator';
import { IsISO6391 } from '../../src/decorator/string/isISO6391';

class MyClass {
  @IsISO6391()
  language: string;
}

describe('IsISO6391 decorator constraint name', () => {
  it('should register the constraint under the isISO6391 key', () => {
    const validator = new Validator();
    const model = new MyClass();
    model.language = 'english';
    const errors = validator.validateSync(model);
    expect(errors).toHaveLength(1);
    expect(Object.keys(errors[0].constraints)).toEqual(['isISO6391']);
  });
});
